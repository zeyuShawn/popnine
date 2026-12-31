import unittest, base64, sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from serve import validate,clean_plan
class ApiTest(unittest.TestCase):
 def test_uploads(self):
  d='data:image/jpeg;base64,'+base64.b64encode(b'test').decode()
  self.assertEqual(len(validate({'photos':[d]*6})[0]),6)
  with self.assertRaises(ValueError):validate({'photos':[d]})
  with self.assertRaises(ValueError):validate({'photos':['fake']*6})
 def test_clean(self):
  p=clean_plan({'theme':'Travel','photos':[{'weight':.4,'density':9,'mask':[[0,0],[1,1],[0,1]]}]},6)
  self.assertEqual(p['photos'][0]['weight'],.4)
  self.assertNotIn('density',p['photos'][0])
  self.assertEqual(len(p['photos']),6)
if __name__=='__main__':unittest.main()
