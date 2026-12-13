using System.Runtime.InteropServices;
using System.Text.Json;
using System.Diagnostics;
using Microsoft.Web.WebView2.WinForms;
using Microsoft.Win32;

namespace StudyGuardHost;
partial class MainWindow {
    [DllImport("user32.dll")] static extern bool RegisterHotKey(IntPtr window,int id,uint modifiers,uint key);
    [DllImport("user32.dll")] static extern bool UnregisterHotKey(IntPtr window,int id);
    public Action<int>? Shortcut;
    public Action? SwitchToLite;
    public void Hotkeys(bool enable){
        foreach(var id in new[]{1,2}){
            UnregisterHotKey(Handle,id);
            if(enable && !RegisterHotKey(Handle,id,0x4003,id==1?0x4Eu:0x4Bu))
                MessageBox.Show("Shortcut already used by another application.");
        }
    }
}
static class Desktop {
    [DllImport("user32.dll")] static extern bool PostMessage(IntPtr window,int message,IntPtr wParam,IntPtr lParam);
    static readonly string file=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData),"StudyGuard","workspaces.json");
    static readonly string run=@"Software\Microsoft\Windows\CurrentVersion\Run";
    static void Open(string target)=>Process.Start(new ProcessStartInfo(target){UseShellExecute=true});
    public static void Bind(MainWindow form,WebView2 web,string url,string exe){
        var core=web.CoreWebView2;
        var spaces=new Dictionary<string,List<string>>();
        try{ if(File.Exists(file))spaces=JsonSerializer.Deserialize<Dictionary<string,List<string>>>(File.ReadAllText(file))??new(); }
        catch(Exception){MessageBox.Show("Cannot load saved workspace paths.");}
        core.NavigationStarting+=(_,e)=>{if(e.Uri!=url)e.Cancel=true;};
        core.NewWindowRequested+=(_,e)=>e.Handled=true;
        core.WebMessageReceived+=(_,e)=>{
            if(e.Source!=url)return;
            try{
                using var json=JsonDocument.Parse(e.WebMessageAsJson);
                var data=json.RootElement;
                var subject=data.GetProperty("subject").GetString()??"General";
                var op=data.GetProperty("op").GetString();
                var value=data.GetProperty("value").GetString()??"";
                if(!spaces.TryGetValue(subject,out var list))spaces[subject]=list=new();
                string? resource=null;
                switch(op){
                    case "lite":form.SwitchToLite?.Invoke();return;
                    case "hotkeys":form.Hotkeys(value=="true");break;
                    case "startup":
                        if(!File.Exists(exe)||Path.GetFileName(exe)!="StudyGuard.exe")throw new Exception("Use the installed StudyGuard.exe.");
                        using(var key=Registry.CurrentUser.CreateSubKey(run)){
                            if(value=="true")key.SetValue("StudyGuard","\""+exe+"\"");
                            else key.DeleteValue("StudyGuard",false);
                        }
                        break;
                    case "wall":
                        form.WindowState=FormWindowState.Normal;
                        form.FormBorderStyle=FormBorderStyle.None;
                        form.Bounds=Screen.FromControl(form).Bounds;
                        form.SendToBack();
                        break;
                    case "unwall":
                        form.FormBorderStyle=FormBorderStyle.Sizable;
                        form.Size=new Size(1120,760);
                        break;
                    case "monitor":
                        var screens=Screen.AllScreens;
                        var area=screens[(Array.IndexOf(screens,Screen.FromControl(form))+1)%screens.Length].WorkingArea;
                        form.WindowState=FormWindowState.Normal;
                        form.Location=area.Location;
                        form.WindowState=FormWindowState.Maximized;
                        break;
                    case "quiet":Open("ms-settings:notifications");break;
                    case "previous":case "next":case "play":
                        var player=Process.GetProcessesByName("Spotify").FirstOrDefault(p=>p.MainWindowHandle!=IntPtr.Zero);
                        if(player==null)throw new Exception("Open the Spotify desktop player first.");
                        int command=op=="previous"?12:op=="next"?11:14;
                        PostMessage(player.MainWindowHandle,0x319,player.MainWindowHandle,(IntPtr)(command<<16));
                        break;
                    case "spotify":
                        if(value==""||value=="https://open.spotify.com/")Open("spotify:");
                        else if(Uri.TryCreate(value,UriKind.Absolute,out var spotify)&&spotify.Scheme=="https"&&spotify.Host=="open.spotify.com")Open(spotify.AbsoluteUri);
                        else throw new Exception("Use an open.spotify.com link.");
                        break;
                    case "pdf":
                        using(var pick=new OpenFileDialog {Filter="PDF|*.pdf"}){
                            if(pick.ShowDialog(form)==DialogResult.OK&&Path.GetExtension(pick.FileName).Equals(".pdf",StringComparison.OrdinalIgnoreCase))resource=pick.FileName;
                        }
                        break;
                    case "folder":
                        using(var pick=new FolderBrowserDialog()){
                            if(pick.ShowDialog(form)==DialogResult.OK)resource=pick.SelectedPath;
                        }
                        break;
                    case "link":
                        if(!Uri.TryCreate(value,UriKind.Absolute,out var target)||target.Scheme!="https")throw new Exception("Enter an HTTPS address.");
                        if(MessageBox.Show(form,"Remember this page for "+subject+"?\n"+target.AbsoluteUri,"StudyGuard",MessageBoxButtons.YesNo)==DialogResult.Yes)resource=target.AbsoluteUri;
                        break;
                    case "clear":list.Clear();break;
                    case "open":
                        foreach(var path in list){
                            if(path.StartsWith("https://")||Directory.Exists(path)||(File.Exists(path)&&path.EndsWith(".pdf",StringComparison.OrdinalIgnoreCase)))Open(path);
                        }
                        break;
                }
                if(resource!=null&&!list.Contains(resource)&&list.Count<12)list.Add(resource);
                if(resource!=null||op=="clear")File.WriteAllText(file,JsonSerializer.Serialize(spaces));
                using var startup=Registry.CurrentUser.OpenSubKey(run);
                core.PostWebMessageAsJson(JsonSerializer.Serialize(new{subject,list,startup=startup?.GetValue("StudyGuard")!=null}));
            }catch(Exception ex){MessageBox.Show(form,ex.Message,"StudyGuard");}
        };
    }
}
