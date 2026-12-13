using System;
using System.Drawing;
using System.IO;
using System.Net.Http;
using System.Text.Json;
using System.Runtime.InteropServices;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace StudyGuardHost;

partial class MainWindow : Form
{
    [DllImport("user32.dll", CharSet=CharSet.Unicode)]
    static extern uint RegisterWindowMessage(string name);
    readonly uint restore = RegisterWindowMessage("StudyGuard.Restore");
    protected override void WndProc(ref Message m)
    {
        if (m.Msg == restore) { Show(); WindowState=FormWindowState.Normal; Activate(); }
        if(m.Msg==0x312)Shortcut?.Invoke(m.WParam.ToInt32());
        base.WndProc(ref m);
    }
}

class MiniWindow : Form
{
    protected override bool ShowWithoutActivation => true;
}

static class Program
{
    [STAThread]
    static void Main(string[] args)
    {
        ApplicationConfiguration.Initialize();
        var url = args.Length > 0 ? args[0] : "http://127.0.0.1:47822/index.html";
        var cacheDir = Path.Combine(
            Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData),
            "StudyGuard",
            "webview_cache"
        );
        Directory.CreateDirectory(cacheDir);

        var form = new MainWindow
        {
            Text = "StudyGuard",
            Width = 1120,
            Height = 760,
            MinimumSize = new Size(900, 640),
            BackColor = Color.FromArgb(20, 23, 28),
            StartPosition = FormStartPosition.CenterScreen,
        };

        var webView = new WebView2
        {
            Dock = DockStyle.Fill,
            DefaultBackgroundColor = Color.FromArgb(20, 23, 28),
        };
        form.Controls.Add(webView);

        form.Load += async (_, _) =>
        {
            try
            {
                var env = await CoreWebView2Environment.CreateAsync(null, cacheDir);
                await webView.EnsureCoreWebView2Async(env);
                webView.CoreWebView2.Settings.AreDefaultContextMenusEnabled = false;
                webView.CoreWebView2.Settings.AreDevToolsEnabled = false;
                Desktop.Bind(form,webView,url,args.Length>1?args[1]:"");
                webView.Source = new Uri(url);
            }
            catch (Exception ex)
            {
                File.AppendAllText(Path.Combine(cacheDir,"startup.log"),ex.Message+Environment.NewLine);
                Environment.Exit(2);
            }
        };

        using var client = new HttpClient { BaseAddress = new Uri(url), Timeout = TimeSpan.FromSeconds(3) };
        using var menu = new ContextMenuStrip();
        using var tray = new NotifyIcon { Icon = SystemIcons.Application, Text = "StudyGuard", ContextMenuStrip = menu, Visible = true };
        using var mini = new MiniWindow {
            FormBorderStyle=FormBorderStyle.None, StartPosition=FormStartPosition.Manual,
            ShowInTaskbar=false, TopMost=true, BackColor=Color.FromArgb(26,29,41),
            Size=new Size(226,44), Opacity=.95
        };
        using var shape = new System.Drawing.Drawing2D.GraphicsPath();
        shape.AddArc(0,0,44,44,90,180);
        shape.AddArc(182,0,44,44,270,180);
        shape.CloseFigure();
        mini.Region=new Region(shape);
        var clock=new Label {Dock=DockStyle.Fill, TextAlign=ContentAlignment.MiddleCenter,
            ForeColor=Color.White, Font=new Font("Segoe UI",11,FontStyle.Bold), Cursor=Cursors.Hand};
        mini.Controls.Add(clock);
        bool active=false, exiting=false, busy=false, alert=false;
        double lastNotice=DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()/1000d-2;
        void Restore(){
            mini.Hide();
            form.Show();
            if(form.WindowState==FormWindowState.Minimized) form.WindowState=FormWindowState.Normal;
            form.Activate();
        }
        menu.Items.Add("Open StudyGuard",null,(_,_)=>Restore());
        form.SwitchToLite=async ()=>{
            if(exiting)return;
            try{
                using var response=await client.PostAsync("/api/prepare_lite",new StringContent("{}"));
                response.EnsureSuccessStatusCode();
                using var doc=JsonDocument.Parse(await response.Content.ReadAsStreamAsync());
                if(!doc.RootElement.GetProperty("result").GetBoolean()){
                    Restore();
                    MessageBox.Show(form,"Finish your session and silence any alarm before switching.","StudyGuard");
                    return;
                }
                exiting=true;
                Environment.ExitCode=42;
                form.Close();
            }catch(Exception ex) when(ex is HttpRequestException or TaskCanceledException or JsonException){
                MessageBox.Show("Could not switch to Lite. Please try again.");
            }
        };
        menu.Items.Add("Switch to Lite",null,(_,_)=>form.SwitchToLite());
        var toggle=new ToolStripMenuItem("Show mini timer") { Checked=true, CheckOnClick=true };
        menu.Items.Add(toggle);
        form.Shortcut=id=>{Restore();webView.CoreWebView2?.PostWebMessageAsJson(JsonSerializer.Serialize(new{shortcut=id}));};
        var pin=new ToolStripMenuItem("Pin widget on desktop") {CheckOnClick=true};
        menu.Items.Add(pin);
        var monitor=0;
        menu.Items.Add("Widget on next monitor",null,(_,_)=>{monitor++;mini.Hide();});
        bool strict=false;
        var end=menu.Items.Add("End session",null,async (_,_)=>{
            if(strict){Restore();MessageBox.Show("Use Emergency exit in StudyGuard.");return;}
            try { using var response=await client.PostAsync("/api/stop_timer",new StringContent("{}")); Restore(); }
            catch(HttpRequestException){Restore();}
            catch(TaskCanceledException){Restore();}
        });
        menu.Items.Add("Exit StudyGuard",null,async (_,_)=>{
            if(strict){Restore();MessageBox.Show("Use Emergency exit in StudyGuard.");return;}
            if(active && MessageBox.Show("End this session and exit StudyGuard?", "StudyGuard", MessageBoxButtons.YesNo)!=DialogResult.Yes)return;
            if(active){
                try {using var response=await client.PostAsync("/api/stop_timer",new StringContent("{}"));response.EnsureSuccessStatusCode();}
                catch(Exception ex) when(ex is HttpRequestException or TaskCanceledException){Restore();return;}
            }
            exiting=true;
            form.Close();
        });
        tray.DoubleClick+=(_,_)=>Restore();
        tray.BalloonTipClicked+=(_,_)=>Restore();
        clock.Click+=(_,_)=>Restore();
        form.FormClosing+=(_,e)=>{
            if(!exiting && e.CloseReason==CloseReason.UserClosing){
                e.Cancel=true;
                form.Hide();
                tray.ShowBalloonTip(2500,"StudyGuard","Running in the tray. Double-click to return or right-click to exit.",ToolTipIcon.Info);
            }
        };
        using var pulse=new System.Windows.Forms.Timer {Interval=1000};
        pulse.Tick+=async (_,_)=>{
            if(busy)return;
            busy=true;
            try {
                using var response=await client.PostAsync("/api/mini_state",new StringContent("{}"));
                response.EnsureSuccessStatusCode();
                using var doc=JsonDocument.Parse(await response.Content.ReadAsStreamAsync());
                var data=doc.RootElement.GetProperty("result");
                var t=data.GetProperty("timer");
                var previousActive=active;
                active=t.GetProperty("active").GetBoolean();
                if(previousActive!=active && (!form.Visible || form.WindowState==FormWindowState.Minimized))
                    webView.CoreWebView2?.PostWebMessageAsJson("{\"sync\":true}");
                strict=data.GetProperty("strict").GetBoolean();
                end.Enabled=active;
                var now=DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()/1000d;
                var notice=data.GetProperty("notice");
                if(notice.ValueKind==JsonValueKind.Array && notice[0].GetDouble()>lastNotice){
                    lastNotice=notice[0].GetDouble();
                    if(!data.GetProperty("quiet").GetBoolean())tray.ShowBalloonTip(3500,"StudyGuard",notice[1].GetString()??"Focus",ToolTipIcon.Info);
                }
                var ringing=data.GetProperty("alarm").GetBoolean();
                if(ringing && !alert) Restore();
                alert=ringing;
                if(active){
                    bool paused=t.TryGetProperty("pause_at",out var stamp);
                    var point=paused?stamp.GetDouble():now;
                    var secs=t.TryGetProperty("stopwatch",out var sw) && sw.GetBoolean()
                        ? Math.Floor(point-t.GetProperty("start").GetDouble()-t.GetProperty("paused").GetDouble())
                        : Math.Ceiling(t.GetProperty("end_timestamp").GetDouble()-point);
                    var span=TimeSpan.FromSeconds(Math.Max(0,secs));
                    var phase=paused?"Paused":t.TryGetProperty("phase",out var ph)?ph.GetString():"Focus";
                    tray.Text=clock.Text=$"{phase}   /   {(int)span.TotalMinutes:00}:{span.Seconds:00}";
                }else {tray.Text="StudyGuard";clock.Text="StudyGuard   /   "+DateTime.Now.ToString("HH:mm");}
                if(pin.Checked || active && toggle.Checked && (!form.Visible || form.WindowState==FormWindowState.Minimized)){
                    if(!mini.Visible){
                        var screens=Screen.AllScreens;
                        var screen=screens[(Array.IndexOf(screens,Screen.FromControl(form))+monitor)%screens.Length].WorkingArea;
                        mini.Location=new Point(screen.Left+(screen.Width-mini.Width)/2,screen.Top+12);
                        mini.Show();
                    }
                }else mini.Hide();
            }
            catch(Exception ex) when(ex is HttpRequestException or TaskCanceledException or JsonException){mini.Hide();}
            finally {busy=false;}
        };
        pulse.Start();
        Application.Run(form);
        tray.Visible=false;
    }
}
