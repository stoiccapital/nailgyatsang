import Section from '@/components/structural/Section';
import Container from '@/components/structural/Container';
import Stack from '@/components/structural/Stack';
import Headline from '@/components/structural/Headline';
import Subheadline from '@/components/structural/Subheadline';
import Grid from '@/components/structural/Grid';
import Paragraph from '@/components/structural/Paragraph';
import PrimaryButton from '@/components/structural/PrimaryButton';
import SecondaryButton from '@/components/structural/SecondaryButton';

export default function Pricing() {
  return (
    <Section id="pricing" spacing="standard">
      <Container>
        <div>
          <Stack gap="xl">
            <Stack gap="md" className="text-center">
              <Headline level={2}>
                Affordable Pricing for Cute Sets
              </Headline>
              <Subheadline>
                Transparent prices, student-friendly and easy to understand.
              </Subheadline>
            </Stack>
            
            <Grid cols={3} gap="lg">
            {[
              { name: 'Gel Overlay (Natural Nails)', price: 'CHF 55', desc: 'For natural-length nails that need a clean, long-lasting refresh.', features: ['Clean prep and cuticle work', 'Thin gel overlay on natural nails', 'Simple shaping included', 'One solid colour or clear finish'], cta: 'Book Gel Overlay', isPrimary: false },
              { name: 'Acrylic Extensions', price: 'CHF 75', desc: 'For girlies who want length, drama and strong structure.', features: ['Tips or forms for length', 'Structured building for strength', 'Custom shaping (almond, coffin, square, etc.)', 'One solid colour included'], cta: 'Book Acrylic Set', isPrimary: true },
              { name: 'Nail Art Add-Ons', price: 'CHF 5–25', desc: 'Add designs and effects on top of any base service.', features: ['French tips, lines and simple designs', 'Chrome, aura and cat-eye effects', 'Stickers, flowers, hearts and more', 'Final price depends on complexity'], cta: 'Ask for Nail Art Quote', isPrimary: false },
            ].map((plan, index) => (
              <div key={index + 1} className={`p-8 bg-bg border-2 rounded-md ${plan.isPrimary ? 'border-primary' : 'border-surface'}`}>
                <Stack gap="md">
                  <Headline level={3}>
                    {plan.name}
                  </Headline>
                  <div>
                    <Headline level={3} className="inline text-heading">
                      {plan.price}
                    </Headline>
                    <span className="text-text">/Set</span>
                  </div>
                  <Paragraph>
                    {plan.desc}
                  </Paragraph>
                  <Stack gap="sm">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex + 1} className="flex items-center gap-16">
                        <span className="text-primary">✓</span>
                        <Paragraph className="text-sm">{feature}</Paragraph>
                      </div>
                    ))}
                  </Stack>
                  <div className="pt-16">
                    {plan.isPrimary ? (
                      <PrimaryButton href="#" className="w-full text-center">
                        {plan.cta}
                      </PrimaryButton>
                    ) : (
                      <SecondaryButton href="#" className="w-full text-center">
                        {plan.cta}
                      </SecondaryButton>
                    )}
                  </div>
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

