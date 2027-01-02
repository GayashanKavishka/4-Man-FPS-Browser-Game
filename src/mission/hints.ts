import type { MissionId } from '../state/save';
/** What hit the player. */ export type Blow = 'bullet' | 'blast' | 'crash' | 'fist' | 'shove' | 'fall' | 'sniper' | 'mine';
/** How he was standing when it ended. */
export interface Fall { level: MissionId; by: Blow; /** metres to whoever it was */ dist: number; /** it came from behind */ behind: boolean; gun: string; reloading: boolean; speed: number; /** crouching or lying */ low: boolean; /** men fighting him */ foes: number; /** on somebody's vehicle, or driving himself */ riding: boolean; driving: boolean }
export interface Hint { si: string; en: string }
const H = (si: string, en: string): Hint => ({ si, en });
/** One piece of advice that fits how he died; the first that applies. */
export function deathHint(f: Fall): Hint {
  if (f.by === 'sniper') return H('එයාගේ කාචය දිලිසෙද්දී බිත්තියක් පිටිපස්සට යන්න. එයා වෙඩි තිබ්බ ගමන් දුවන්න.', 'Get behind a wall when his lens flashes. Run as soon as he has fired.');
  if (f.by === 'mine') return H('Beep එක වේගවත් වෙද්දී හෙමින් යන්න. හාරපු පස්, වයර් උඩින් යන්න එපා. ළඟට ගිහින් Ctrl ඔබලා දිගා වෙලා E අල්ලගෙන ඉන්න.', 'Go slowly when the detector gets faster, and keep off the dug-up earth and the wires. Close to a mine, lie down with Ctrl and hold E.');
  if (f.by === 'fall') return H('පාලමේ දාරෙන් ඈත් වෙලා ඉන්න.', 'Keep away from the edge.');
  if (f.by === 'fist') return H('එයා අත උස්සද්දිම දකුණු mouse button එකෙන් අත් දෙක ඉස්සරහට ගන්න. අත් දෙකම ඉස්සුවොත් S එකෙන් පස්සට යන්න.', 'Guard with the right button as he swings. When he lifts both arms, step back with S.');
  if (f.by === 'shove') return H('එයාට ළං වෙන්න දෙන්න එපා. දුරින් ඉඳන් ගහන්න.', 'Do not let him come close. Fight him from a distance.');
  if (f.by === 'crash') return H('වංගුවලට කලින් වේගය අඩු කරන්න. S එකෙන් brake, Space එකෙන් හදිසි brake.', 'Slow down before the bends: S brakes, Space is the emergency brake.');
  if (f.by === 'blast') return f.riding ? H('Rocket එකක් එද්දී C ඔබලා පාත් වෙන්න. එහෙම නැත්නම් ඒකට වෙඩි තියලා අහසෙදිම පුපුරවන්න.', 'Duck with C when a rocket comes, or shoot it down in the air.') : H('එක තැන ඉන්න එපා. පිපිරීමක් වෙන තැනකින් මීටර් 5කටවත් ඈත් වෙන්න.', 'Do not stay in one place. Keep at least 5 metres from where it goes off.');
  if (f.driving) return H('නවත්තන්න එපා. වේගෙන් යද්දී උන්ට වද්දන්න අමාරුයි.', 'Do not stop. You are hard to hit at speed.');
  if (f.riding) return H('වෙඩි වැඩි වෙද්දී C ඔබලා පාත් වෙන්න. Health ආවම ආයෙ නැගිටලා වෙඩි තියන්න.', 'Duck with C when the fire gets heavy. Rise and shoot again once you have recovered.');
  if (f.reloading) return H('එළියේ ඉඳන් reload කරන්න එපා. මුලින්ම මොකක් හරි පිටිපස්සට යන්න.', 'Do not reload in the open. Get behind something first.');
  if (f.behind) return H('වෙඩි ආවේ පිටිපස්සෙන්. රතු ලකුණ තියෙන පැත්තට හැරෙන්න, නැත්නම් ඒ පැත්තෙන් හැංගෙන්න.', 'The shots came from behind. Turn to the red mark, or put cover on that side.');
  if (f.gun === 'pistol' && f.dist > 16) return H('ඈත ඉන්න අයට Glock 19 එක මදි. 1 ඔබලා M4A1 එක ගන්න.', 'The Glock 19 is too weak at that distance. Press 1 for the M4A1.');
  if (f.speed > 3.9) return H('එළිමහනේ දුවන්න එපා. එක cover එකකින් ඊළඟ එකට විතරක් යන්න.', 'Do not run in the open. Move from one piece of cover to the next.');
  if (!f.low && f.dist > 22) return H('C ඔබලා පාත් වෙන්න. ඈත ඉඳන් වද්දන්න උන්ට අමාරු වෙනවා.', 'Crouch with C. From far away they find it harder to hit you.');
  if (f.foes > 3) return H('එකපාර හැමෝටම පේන්න ඉන්න එපා. එක පැත්තකින් එක්කෙනා ගානේ ඉවර කරන්න.', 'Do not let all of them see you at once. Take them from one side, one by one.');
  return H('Cover එකක් පිටිපස්සේ ඉන්න. තිරය රතු වෙද්දී ටිකක් හැංගිලා health එන්න දෙන්න.', 'Stay behind cover. When the screen turns red, hide for a moment and recover.'); }
/** Mission 2: the captain alone in the street, and the yard with the generator. */
export const ALONE = H('ලලිත් සර්ට ළඟම ඉන්න එකාට මුලින්ම ගහන්න. Wheel එකෙන් zoom අඩු කළාම මුළු තැනම පේනවා.', 'Shoot first at the man nearest to the captain. Turn the wheel to zoom out and see the whole square.'), YARD = H('Glock 19 එක විතරක් පාවිච්චි කරන්න. එකෙක් තනි වෙනකම් ඉන්න.', 'Use only the Glock 19, and wait until a guard is alone.');
/** Mission 3: Rider 04 was found in his hiding place. */ export const HIDING = H('කවුරුහරි ගෙදරට එද්දී එයා රයිඩර් 04ට ළං වෙන්න කලින් Glock 19 එකෙන් වෙඩි තියන්න.', 'When somebody comes to the house, stop him with the Glock 19 before he gets near Rider 04.');
/** When the mission failed although he lived. */
export const FAILED: Record<MissionId, Hint> = { 1: H('පාත් වෙලා යන්න, කැප්ටන් ළඟින්ම ඉන්න.', 'Stay low, and stay close to the captain.'), 2: H('ඉස්කෝලේ ඇතුළේ Glock 19 එක විතරක් පාවිච්චි කරන්න. දොස්තරගේ ඉස්සරහින් ඉන්න.', 'Use only the Glock 19 inside the school, and stay in front of the doctor.'), 3: H('කණ්ඩායමෙන් ඈත් වෙන්න එපා. Helicopter එක බේරගන්න නම් උන්ගේ වෙඩි තියන අයට මුලින්ම ගහන්න.', 'Keep up with the others. To save the helicopter, shoot first at whoever fires at it.'), 4: H('බෝට්ටුවට ළඟම ඉන්න අයට මුලින්ම ගහන්න. බෝම්බ තිබ්බට පස්සේ නවතින්න එපා.', 'Shoot the nearest boats first. Once the charges are set, do not stop.'), 5: H('අඳුරේ ඉන්න, පාත් වෙලා යන්න. සැක කළොත් locker එකක හැංගෙන්න.', 'Stay in the dark and crouch. If they suspect something, hide in a locker.'), 6: H('කාටවත් පේන්නේ නැති එක්කෙනාට විතරක් වෙඩි තියන්න. "!" එක ආවොත් ඉක්මනට එයාව නවත්තන්න.', 'Shoot only a man nobody is looking at. If a "!" appears, stop that man at once.'), 7: H('ඔරලෝසුව බලාගෙන යන්න. හැම වෙඩිල්ලකටම නවතින්න ඕන නෑ.', 'Watch the clock. You need not stop for every shot.') };
