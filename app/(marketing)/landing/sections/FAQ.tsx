import Section from '@/components/structural/Section';
import Container from '@/components/structural/Container';
import Stack from '@/components/structural/Stack';
import Headline from '@/components/structural/Headline';
import Subheadline from '@/components/structural/Subheadline';
import Paragraph from '@/components/structural/Paragraph';

export default function FAQ() {
  return (
    <Section id="faq" spacing="standard">
      <Container>
        <div>
          <Stack gap="xl">
            <Stack gap="md" className="text-center">
              <Headline level={2}>
                Frequently Asked Questions
              </Headline>
              <Subheadline>
                Everything you need to know before booking.
              </Subheadline>
            </Stack>
            
            <div className="max-w-3xl mx-auto">
            <Stack gap="lg">
              {[
                { q: 'Where is your studio located?', a: "I work from a cozy home studio in Luzern. You'll receive the exact address and directions after your booking is confirmed." },
                { q: 'How long does an appointment take?', a: 'Gel overlays usually take around 1–1.5 hours. Acrylic sets take about 1.5–2 hours. Nail art can add extra time depending on the design.' },
                { q: 'How hygienic is your setup?', a: 'All tools are disinfected and sanitized after every client. The table and surfaces are cleaned between appointments to keep everything safe and hygienic.' },
                { q: 'Do you offer evening or weekend slots?', a: 'Yes. I offer flexible times for students and working girlies. You can request evening or weekend slots when you book or via DM.' },
                { q: 'Is this studio beginner-friendly?', a: "Yes. Whether it's your first ever set or your first time with long nails, I'll walk you through everything and make sure you feel comfortable." },
                { q: 'How can I book an appointment?', a: 'Use the booking button on the website or send me a DM on Instagram for quick replies and available times.' },
              ].map((item, index) => (
                <div key={index + 1} className="p-8 bg-bg border border-surface rounded-md">
                  <Stack gap="sm">
                    <Headline level={3}>
                      {item.q}
                    </Headline>
                    <Paragraph>
                      {item.a}
                    </Paragraph>
                  </Stack>
                </div>
              ))}
            </Stack>
          </div>
          </Stack>
        </div>
      </Container>
    </Section>
  );
}

