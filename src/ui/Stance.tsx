/** The small man beside the health bar: standing, crouched or lying down. Drawn with thick round lines on a 48 x 48 field, facing right. */
const MEN = {
  stand: { head: [23, 7], gun: 'M19 20 43 17', legs: 'M21 27 18 36 16 45 M22 27 27 35 27 45', body: 'M22 15 21 27', arms: 'M22 16 28 21 34 18' },
  crouch: { head: [23, 16], gun: 'M19 28 43 25', legs: 'M18 36 29 35 29 45 M18 36 20 44 11 45', body: 'M22 24 18 35', arms: 'M22 25 28 30 34 26' },
  prone: { head: [32, 32], gun: 'M28 40 47 37', legs: 'M16 41 9 41 2 44 M16 41 9 40 2 38', body: 'M28 38 16 41', arms: 'M28 38 33 43 38 40' },
} as const;
export type Pose = keyof typeof MEN; const NAME: Record<Pose, string> = { stand: 'Standing', crouch: 'Crouched', prone: 'Lying down' };
export function Stance({ pose }: { pose: Pose }) { const m = MEN[pose]; return <div className="stance"><svg key={pose} viewBox="0 0 48 48" role="img" aria-label={NAME[pose]} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><circle cx={m.head[0]} cy={m.head[1]} r="4.6" fill="currentColor" stroke="none" /><path d={m.body} strokeWidth="8" /><path d={m.legs} strokeWidth="5" /><path d={m.arms} strokeWidth="3.6" /><path d={m.gun} strokeWidth="2.4" /></svg></div>; }
