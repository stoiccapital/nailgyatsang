import Section from '@/components/structural/Section';
import Container from '@/components/structural/Container';
import Stack from '@/components/structural/Stack';
import Headline from '@/components/structural/Headline';
import Subheadline from '@/components/structural/Subheadline';
import Grid from '@/components/structural/Grid';
import Paragraph from '@/components/structural/Paragraph';

export default function UseCases() {
  return (
    <Section id="use-cases" spacing="standard">
      <Container>
        <div>
          <Stack gap="xl">
            <Stack gap="md" className="text-center">
              <Headline level={2}>
                Perfect Nails for Every Girlie Moment
              </Headline>
              <Subheadline>
                Affordable sets that fit your everyday life, special occasions and everything in between.
              </Subheadline>
            </Stack>
            
            <Grid cols={3} gap="lg">
            {[
              { title: 'Everyday Cute', desc: 'Clean, natural nails that make you look put together without trying too hard.', metric: 'Retention: around 3–4 weeks with proper care.' },
              { title: 'Date-Night Nails', desc: 'Soft, romantic looks like French, chrome or aura to boost your confidence instantly.', metric: 'Most booked: soft pinks and French tips.' },
              { title: 'Baddie Sets', desc: 'Long, sharp and bold nails for your full bad-bitch era.', metric: 'Best with acrylic extensions and strong shaping.' },
              { title: 'Work & Uni Friendly', desc: 'Neutral, simple designs that still look clean and professional for office and campus.', metric: 'Light nudes and soft beige tones are client favorites.' },
              { title: 'Events & Photos', desc: 'Birthday, graduation or party nails that look good in every picture.', metric: 'Nail art add-ons available on all sets.' },
              { title: 'Self-Care Days', desc: 'Book a chill appointment just for you, with music, tea and a cozy vibe.', metric: 'Ideal for anxious or first-time nail clients.' },
            ].map((item, index) => (
              <div key={index + 1} className="p-8 bg-bg border border-surface rounded-md">
                <Stack gap="sm">
                  <Headline level={3}>
                    {item.title}
                  </Headline>
                  <Paragraph>
                    {item.desc}
                  </Paragraph>
                  <p className="text-sm text-text opacity-75">{item.metric}</p>
                </Stack>
              </div>
            ))}
            </Grid>
          </Stack>
        </div>
      </Container>
    </Section>
  );
}

