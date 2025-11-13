import { Trophy, Medal, Award, Star } from 'lucide-react';

const achievements = [
  {
    icon: Trophy,
    title: 'LeetCode Champion',
    description: '500+ problems solved',
    stat: 'Max Rating: 1721',
    color: 'primary',
  },
  {
    icon: Medal,
    title: 'Hackathon Winner',
    description: 'SPIT Hackathon 2025',
    stat: 'Road Safety Solutions',
    color: 'secondary',
  },
  {
    icon: Award,
    title: 'Hack-Sphere Champion',
    description: 'Winner 2025',
    stat: 'Cloud-Native Apps',
    color: 'accent',
  },
  {
    icon: Star,
    title: 'SIH Finalist',
    description: 'Smart India Hackathon 2024',
    stat: 'AI Platform',
    color: 'primary',
  },
  {
    icon: Trophy,
    title: 'Research Published',
    description: '4 Research Papers',
    stat: 'Published Works',
    color: 'secondary',
  },
  {
    icon: Medal,
    title: 'Patent Secured',
    description: 'Coal Cargo Optimization',
    stat: 'Dec 2024',
    color: 'accent',
  },
];

export const Achievements = () => {
  return (
    <section className="py-20 px-4 relative" id="achievements">
      <div className="container max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-sm font-orbitron tracking-widest text-primary">[ ACHIEVEMENT UNLOCKED ]</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-glow mb-4">TROPHIES</h2>
          <p className="text-xl text-muted-foreground">Recognition and awards earned</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, idx) => {
            const Icon = achievement.icon;
            return (
              <div
                key={achievement.title}
                className="gaming-border bg-card/50 backdrop-blur-sm rounded-xl p-6 hover:scale-105 transition-all duration-300 group animate-slide-in-left"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg bg-${achievement.color}/10 group-hover:animate-pulse-glow`}>
                    <Icon className={`h-8 w-8 text-${achievement.color}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-orbitron font-bold mb-2 group-hover:text-primary transition-colors">
                      {achievement.title}
                    </h3>
                    <p className="text-foreground/80 mb-1">{achievement.description}</p>
                    <div className="text-sm font-rajdhani text-muted-foreground">
                      {achievement.stat}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
