import Section from '@/components/structural/Section';
import Container from '@/components/structural/Container';
import Stack from '@/components/structural/Stack';
import Grid from '@/components/structural/Grid';
import Headline from '@/components/structural/Headline';
import Subheadline from '@/components/structural/Subheadline';
import Paragraph from '@/components/structural/Paragraph';

export default function Features() {
  return (
    <Section id="features" spacing="standard">
      <Container>
        <div>
          <Stack gap="xl">
            <Stack gap="md" className="text-center">
              <Headline level={2}>
                What You Can Get
              </Headline>
              <Subheadline>
                All the nail essentials — beginner-friendly pricing, clean technique and cute results.
              </Subheadline>
            </Stack>
            
            <Stack gap="xl">
            {[
              { title: 'Gel Nails', para1: 'Thin, natural-looking gel overlays that feel light but stay strong for weeks.', para2: 'Perfect for girlies who want clean, low-maintenance nails that always look put together.' },
              { title: 'Acrylic Extensions', para1: 'Structured acrylic sets for length, drama and full bad-bitch energy.', para2: 'Built with care and shaped clean, even for first-timers who have never worn long nails before.' },
              { title: 'Nail Art & Effects', para1: 'From simple lines and French tips to chrome, aura, cat-eye and cute stickers.', para2: 'Affordable add-ons so you can change your style every month without blowing your budget.' },
            ].map((item, index) => (
              <Grid key={index + 1} cols={2} gap="sm" className="items-center">
                <div>
                  <Stack gap="sm">
                    <div className="w-12 h-12 bg-surface rounded-md flex items-center justify-center">
                      <p className="text-heading text-xs">Icon</p>
                    </div>
                    <Headline level={3}>
                      {item.title}
                    </Headline>
                    <Paragraph>
                      {item.para1}
                    </Paragraph>
                    <Paragraph>
                      {item.para2}
                    </Paragraph>
                  </Stack>
                </div>
                <div className="aspect-video bg-surface rounded-md flex items-center justify-center">
                  <p className="text-text opacity-75">Nail service preview {index + 1}</p>
                </div>
              </Grid>
            ))}
            </Stack>
          </Stack>
        </div>
      </Container>
    </Section>
  );
}

