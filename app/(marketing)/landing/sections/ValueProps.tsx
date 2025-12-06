import Section from '@/components/structural/Section';
import Container from '@/components/structural/Container';
import Stack from '@/components/structural/Stack';
import Headline from '@/components/structural/Headline';
import Subheadline from '@/components/structural/Subheadline';
import Grid from '@/components/structural/Grid';
import Paragraph from '@/components/structural/Paragraph';

export default function ValueProps() {
  return (
    <Section id="value-props" spacing="standard">
      <Container>
        <div>
          <Stack gap="xl" className="text-center">
            <Stack gap="md" className="text-center">
              <Headline level={2}>
                Cute Nails. Clean Work. Great Vibes.
              </Headline>
              <Subheadline>
                Everything you need for nails that look good, last long, and fit your budget.
              </Subheadline>
            </Stack>
            
            <Grid cols={3} gap="lg">
            {[
              { title: 'Long-Lasting Retention', body: 'Nails that stay flawless for up to 3–4 weeks. Less lifting, fewer breaks, more time enjoying your set.' },
              { title: 'Perfect Shaping Every Time', body: 'Square, almond, coffin or ballerina — each nail is shaped clean and symmetrical for that polished bad-bitch look.' },
              { title: 'Swiss-Grade Hygiene', body: 'Tools are disinfected and sanitized after every client. Clean workspace, safe practices, no compromise.' },
              { title: 'Affordable Girlies Pricing', body: 'Student-friendly prices without cutting corners on quality. Cute nails without the luxury price tag.' },
              { title: 'Cozy Home Studio', body: 'Private, quiet and relaxed. A safe space where you can switch off, listen to music and enjoy your appointment.' },
              { title: 'Good Vibes Only', body: 'Friendly, funny and judgment-free. Expect laughs, girl talk and a chill atmosphere every time.' },
            ].map((item, index) => (
              <div key={index + 1} className="p-8 bg-bg border border-surface rounded-md">
                <Stack gap="sm">
                  <div className="w-12 h-12 bg-surface rounded-md flex items-center justify-center">
                    <p className="text-heading text-xs">Icon</p>
                  </div>
                  <Headline level={3}>
                    {item.title}
                  </Headline>
                  <Paragraph>
                    {item.body}
                  </Paragraph>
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

