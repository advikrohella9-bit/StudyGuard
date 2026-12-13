import time
import unittest
from unittest.mock import patch
import rules
import sessions


class TestFocusPolicies(unittest.TestCase):
    def test_night_window(self):
        cfg = rules.validate(dict(games=['Game.exe'], scheduled=True, fromTime='22:00', untilTime='06:00'))
        for hour in (0,5,6,20,22,23):
            point=time.mktime((2026,12,12,hour,0,0,0,0,-1))
            self.assertEqual(bool(rules.game_block({'rules':cfg},point)),hour>=22 or hour<6)

    @patch('sessions.save_state')
    def test_breaks_and_earned_minutes(self, save):
        state={'rules':rules.validate(dict(earn=True, games=['Game.exe'],strict=True))}
        sessions.begin(state,30,{'rounds':2},time.time())
        self.assertTrue(rules.locked(state))
        for phase in ('Break','Focus','Idle'):
            sessions.advance(state,state['timer']['end_timestamp'])
            self.assertEqual(state['timer']['phase'],phase)
        self.assertFalse(rules.locked(state))
        self.assertEqual(rules.credit(state),15)
        state.update(spent=15,playUntil=200)
        self.assertEqual(rules.credit(state),0)
        self.assertEqual(rules.game_block(state,199),[])
        self.assertEqual(rules.game_block(state,200),['game.exe'])

    def test_browsing(self):
        state={'rules':rules.validate(dict(webQuiet=True,deny=['Example.org'])),
               'allowed_websites':['study.org'],'allowed_youtube_channels':[]}
        for mode in ('Light','Balanced','Deep','Exam'):
            sessions.begin(state,30,dict(mode=mode),time.time())
            cfg=rules.browser_state(state)
            self.assertEqual(cfg['active'], mode!='Light')
            self.assertEqual(cfg['restricted'],mode in ('Exam','Deep'))
            self.assertTrue(cfg['quiet'])
            self.assertEqual(cfg['deny'],['example.org'])
            if mode=='Exam': self.assertEqual(cfg['allowed_websites'],[])
            state['timer']['phase']='Break'
            self.assertFalse(rules.browser_state(state)['quiet'])

