import Section from '@/components/structural/Section';
import Container from '@/components/structural/Container';
import Stack from '@/components/structural/Stack';
import Headline from '@/components/structural/Headline';
import Subheadline from '@/components/structural/Subheadline';
import Grid from '@/components/structural/Grid';
import Paragraph from '@/components/structural/Paragraph';

export default function Testimonials() {
  return (
    <Section id="testimonials" spacing="standard">
      <Container>
        <div>
          <Stack gap="xl">
            <Stack gap="md" className="text-center">
              <Headline level={2}>
                What Luzern Girlies Say
              </Headline>
              <Subheadline>
                Real clients. Real retention. Real cute sets.
              </Subheadline>
            </Stack>
            
            <Grid cols={3} gap="lg">
            {[
              { quote: "Literally the best nails I've had in Luzern. They lasted 4 weeks and the shaping was perfect.", name: 'Sara', role: 'Student', metric: 'Set: short gel overlay' },
              { quote: 'I love the home studio vibe. Cozy, clean and super friendly. The price is amazing for the quality.', name: 'Jana', role: 'Young professional', metric: 'Retention: 3+ weeks' },
              { quote: "She made me feel so safe and welcome from the first appointment. My new go-to nail girl.", name: 'Elena', role: '22, first-time client', metric: 'Service: gel overlay + simple art' },
              { quote: 'Affordable AND cute? Yes please. These nails survived work, gym and nights out.', name: 'Mira', role: '20, part-time barista', metric: 'Service: acrylic extensions' },
              { quote: 'Perfect shaping every time. I always get compliments at the office.', name: 'Lea', role: '27, office job', metric: 'Shape: almond, neutral tones' },
              { quote: 'Such good vibes. I always leave with fresh nails and a better mood.', name: 'Noemi', role: '19, student', metric: 'Regular: 3–4 week fills' },
            ].map((item, index) => (
              <div key={index + 1} className="p-8 bg-bg border border-surface rounded-md">
                <Stack gap="sm">
                  <Paragraph className="text-lg italic">
                    &ldquo;{item.quote}&rdquo;
                  </Paragraph>
                  <div>
                    <Headline level={3} className="text-heading text-base font-semibold">
                      {item.name}
                    </Headline>
                    <Paragraph className="text-sm">{item.role}</Paragraph>
                  </div>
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

