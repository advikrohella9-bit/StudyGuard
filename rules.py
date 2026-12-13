"""Opt-in focus restrictions. Gaming credit buys wall-clock time outside focus."""
import re
import time
from state import is_timer_effectively_active

def validate(raw):
    flags = {k: raw.get(k) is True for k in ('quiet','webQuiet','strict','delay','scheduled','earn','studyYT')}
    for k, default in [('fromTime','09:00'), ('untilTime','17:00')]:
        value = raw.get(k, default)
        if not re.fullmatch(r'(?:[01]\d|2[0-3]):[0-5]\d', value):
            raise ValueError('Invalid hours')
        flags[k] = value
    if flags['scheduled'] and flags['fromTime']==flags['untilTime']:
        raise ValueError('Choose different start and end times')
    flags['games'] = sorted(set(x.lower() for x in raw.get('games',[]) if re.fullmatch(r'[^<>:"/\\|?*\x00-\x1f]+\.exe', x, re.I)))
    flags['deny'] = sorted(set(x.lower() for x in raw.get('deny',[]) if re.fullmatch(r'[A-Za-z0-9.-]+', x)))
    if (flags['earn'] or flags['scheduled']) and not flags['games']:
        raise ValueError('Select games before enabling restrictions')
    return flags

def credit(state):
    return max(0, sum(h['seconds'] for h in state.get('history',[]))//3600*15-state.get('spent',0))

def locked(state):
    return state['timer'].get('active') and state.get('rules',{}).get('strict')

def game_block(state, now):
    r=state.get('rules',{})
    a,b=r.get('fromTime',''),r.get('untilTime','')
    stamp=time.strftime('%H:%M',time.localtime(now))
    scheduled=r.get('scheduled') and (a<=stamp<b if a<b else stamp>=a or stamp<b)
    if scheduled or r.get('earn') and state.get('playUntil',0)<=now:
        return r['games']
    return []

def browser_state(s):
    r=s.get('rules',{})
    mode=s['timer'].get('mode','Deep')
    active=is_timer_effectively_active(s) and mode!='Light'
    return dict(active=active, quiet=bool(is_timer_effectively_active(s) and r.get('webQuiet')), restricted=mode in ('Deep','Exam'), studyYT=r.get('studyYT',True),
        deny=r.get('deny',[]), allowed_websites=[] if mode=='Exam' else s['allowed_websites'],
        allowed_youtube_channels=s['allowed_youtube_channels'], end_timestamp=s['timer']['end_timestamp'])

