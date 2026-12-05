import re, time
v = str(int(time.time()) // 100)
p = 'android/app/build.gradle'
g = open(p).read()
g = re.sub(r'versionCode \d+', 'versionCode ' + v, g)
g = re.sub(r'versionName "[^"]*"', 'versionName "1.0.' + v + '"', g)
open(p, 'w').write(g)
print('version bumped to', v)
