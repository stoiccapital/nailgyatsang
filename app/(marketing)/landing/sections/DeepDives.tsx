import Section from '@/components/structural/Section';
import Container from '@/components/structural/Container';
import Stack from '@/components/structural/Stack';
import Grid from '@/components/structural/Grid';
import Headline from '@/components/structural/Headline';
import Subheadline from '@/components/structural/Subheadline';
import Paragraph from '@/components/structural/Paragraph';

export default function DeepDives() {
  return (
    <Section id="deep-dives" spacing="standard">
      <Container>
        <div>
          <Stack gap="xl">
            <Stack gap="md" className="text-center">
              <Headline level={2}>
                More Than Just Nails
              </Headline>
              <Subheadline>
                Every appointment focuses on structure, safety and feeling good in your own skin.
              </Subheadline>
            </Stack>
            
            <Stack gap="xl">
            {[
              { title: 'Structure & Strength', para1: 'Balanced structure helps your nails last longer and feel more comfortable.', para2: 'Even as a beginner tech, I follow careful prep and building steps to reduce lifting and breaking.' },
              { title: 'Hygiene You Can Trust', para1: 'All tools are disinfected and sanitized after every client to keep your hands safe.', para2: 'You get Swiss-grade cleanliness in a relaxed home environment.' },
              { title: 'Safe Space Energy', para1: "Come as you are — shy, chatty, anxious or excited. You're always welcome.", para2: 'Perfect for first-time clients or girlies who want a quiet, cozy appointment with good vibes only.' },
            ].map((item, index) => {
              const itemNum = index + 1;
              const isEven = itemNum % 2 === 0;
              return (
                <Grid key={itemNum} cols={2} gap="sm" className="items-center">
                  <div className={isEven ? 'md:order-2' : ''}>
                    <div className="aspect-video bg-surface rounded-md flex items-center justify-center">
                      <p className="text-text opacity-75">Service detail preview {itemNum}</p>
                    </div>
                  </div>
                  <div className={isEven ? 'md:order-1' : ''}>
                    <Stack gap="sm">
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
                </Grid>
              );
            })}
            </Stack>
          </Stack>
        </div>
      </Container>
    </Section>
  );
}

