import React from 'react'
import { motion } from 'framer-motion'
import { Train, HardHat, Wrench, Clock, Phone, Mail, MapPin, Shield, ChevronRight, Users, ClipboardList } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: i => ({ opacity: 1, y: 0, transition: { delay: 0.08 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] } })
}

const Section = ({ id, className = '', children }) => (
  <section id={id} className={`relative isolate ${className}`}>{children}</section>
)

const Container = ({ className = '', children }) => (
  <div className={`mx-auto w-full max-w-7xl px-6 md:px-10 ${className}`}>{children}</div>
)

const Badge = ({ children }) => (
  <span className="inline-flex items-center gap-2 rounded-full bg-emerald-600/20 px-3 py-1 text-xs font-medium text-emerald-300">{children}</span>
)

const Button = ({ children, href, outline, size='md', className='' }) => {
  const sizes = { md: 'px-4 py-2 text-sm', lg: 'px-5 py-2.5 text-sm' }
  const base = outline
    ? 'border border-white/15 bg-white/5 hover:bg-white/10'
    : 'bg-emerald-600 hover:bg-emerald-500'
  const Comp = href ? 'a' : 'button'
  return (
    <Comp href={href} className={`${sizes[size]} inline-flex items-center gap-2 rounded-md font-medium transition ${base} ${className}`}>
      {children}
    </Comp>
  )
}

const Card = ({ children, className='' }) => (
  <div className={`rounded-2xl border border-white/10 bg-white/5 ${className}`}>{children}</div>
)
const CardHeader = ({ children, className='' }) => (
  <div className={`p-6 ${className}`}>{children}</div>
)
const CardContent = ({ children, className='' }) => (
  <div className={`p-6 ${className}`}>{children}</div>
)
const CardFooter = ({ children, className='' }) => (
  <div className={`px-6 pb-6 ${className}`}>{children}</div>
)

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 antialiased">
      {/* Top gradient bloom */}
      <div aria-hidden className="pointer-events-none fixed inset-x-0 top-[-10rem] z-0 blur-3xl">
        <div className="mx-auto h-64 w-[40rem] rounded-full bg-gradient-to-b from-emerald-500/30 via-sky-500/20 to-fuchsia-500/10" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-neutral-950/60 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/50">
        <Container className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-8 w-8 place-items-center rounded-md bg-emerald-500/20">
              <Train className="h-5 w-5" />
            </div>
            <span className="text-sm font-semibold tracking-wider text-neutral-200">UNITY RAIL SERVICES LTD</span>
          </div>
          <nav className="hidden items-center gap-6 text-sm md:flex">
            <a className="text-neutral-300 hover:text-white" href="#services">Services</a>
            <a className="text-neutral-300 hover:text-white" href="#capabilities">Capabilities</a>
            <a className="text-neutral-300 hover:text-white" href="#compliance">Compliance</a>
            <a className="text-neutral-300 hover:text-white" href="#work">Work</a>
            <a className="text-neutral-300 hover:text-white" href="#contact">Contact</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button size="md" href="#contact" className="hidden md:inline-flex">Request Staff</Button>
          </div>
        </Container>
      </header>

      {/* Hero */}
      <Section id="home" className="pt-16">
        <Container className="grid grid-cols-1 items-center gap-10 pb-8 pt-10 md:grid-cols-12 md:pb-16 md:pt-16">
          <div className="order-2 md:order-1 md:col-span-7">
            <motion.div initial="hidden" animate="show" variants={fadeUp}>
              <Badge>Rail workforce, done right</Badge>
              <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
                People for the UK rail <span className="text-emerald-300">night & day</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg text-neutral-300">
                Unity Rail supplies qualified, safety‑critical personnel for track renewals, maintenance and project delivery — fast, compliant and 24/7.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button size="lg" className="gap-2">
                  <ClipboardList className="h-4 w-4" /> Get RISQS‑ready with us
                </Button>
                <Button outline size="lg" className="gap-2">
                  <Phone className="h-4 w-4" /> Speak to scheduling
                </Button>
              </div>
              <div className="mt-6 flex flex-wrap gap-3 text-xs text-neutral-400">
                <div className="glass inline-flex items-center gap-2 rounded-full px-3 py-1">
                  <Shield className="h-3.5 w-3.5" /> Sentinel | PTS | D&A
                </div>
                <div className="glass inline-flex items-center gap-2 rounded-full px-3 py-1">
                  <Clock className="h-3.5 w-3.5" /> 24/7 possessions
                </div>
                <div className="glass inline-flex items-center gap-2 rounded-full px-3 py-1">
                  <Users className="h-3.5 w-3.5" /> National coverage
                </div>
              </div>
            </motion.div>
          </div>
          <div className="order-1 md:order-2 md:col-span-5">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-500/10 via-sky-500/10 to-fuchsia-500/10">
                {/* Decorative rails */}
                <div className="absolute inset-0 grid grid-rows-6 opacity-60">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="relative">
                      <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                    </div>
                  ))}
                </div>
                <div className="absolute bottom-4 right-4 rounded-md bg-black/40 px-3 py-1 text-xs">Unity crews on shift</div>
              </div>
            </motion.div>
          </div>
        </Container>

        {/* Marquee */}
        <div className="marquee border-y border-white/5 bg-neutral-900/40">
          <div className="marquee-track">
            {["Track Renewals","Maintenance","Possession Support","Safety‑Critical","Thermit Welders","Lookouts","COSS","SWL","MC/CC","OTP","Drivers","Cleaners"].map((word, i) => (
              <span key={i} className="text-sm text-neutral-300">{word}</span>
            ))}
            {["Track Renewals","Maintenance","Possession Support","Safety‑Critical","Thermit Welders","Lookouts","COSS","SWL","MC/CC","OTP","Drivers","Cleaners"].map((word, i) => (
              <span key={`b-${i}`} className="text-sm text-neutral-300">{word}</span>
            ))}
          </div>
        </div>
      </Section>

      {/* Highlights */}
      <Section className="py-14">
        <Container>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[{title:'Rapid response',desc:'Stand‑up night shifts and weekend possessions at short notice.',Icon:Clock},{title:'Safety first',desc:'Sentinel‑verified crews, D&A compliant, briefed and signed on.',Icon:Shield},{title:'Paperless ops',desc:'Digital timesheets, fatigue & competence tracking built‑in.',Icon:ClipboardList}].map(({title,desc,Icon},i)=> (
              <Card key={i}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-lg bg-white/5"><Icon className="h-5 w-5"/></div>
                    <div className="text-base font-semibold">{title}</div>
                  </div>
                  <p className="pt-1 text-sm text-neutral-300">{desc}</p>
                </CardHeader>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* Services */}
      <Section id="services" className="py-20">
        <Container>
          <motion.h2 className="text-3xl font-semibold md:text-4xl" initial="hidden" whileInView="show" viewport={{ once:true }} custom={0} variants={fadeUp}>Core services</motion.h2>
          <p className="mt-3 max-w-2xl text-neutral-300">From planned works to emergency call‑outs, Unity supplies multi‑disciplinary rail teams who arrive qualified, briefed and ready.</p>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Safety‑critical staff', desc: 'COSS, SWL, Lookout, PICOP assistants, IWA — fully briefed and signed on.', Icon: HardHat },
              { title: 'Track labour', desc: 'P‑Way teams for renewals & maintenance, ballast & sleepers, stressing & clipping.', Icon: Wrench },
              { title: 'Thermit welding crews', desc: 'Experienced welders with support, compliant with standards and QA.', Icon: Train },
              { title: 'OTP & machine control', desc: 'MC/CC for dozers & on‑track plant; banksmen and slingers available.', Icon: ClipboardList },
              { title: 'Access & possessions', desc: 'Night & weekend possession support, line blocks, isolations support.', Icon: Clock },
              { title: 'Site logistics & cleaning', desc: 'Drivers, minibus crews, site cleaning teams for hand‑back quality.', Icon: Users },
            ].map(({ title, desc, Icon }, i) => (
              <Card key={i} className="bg-gradient-to-b from-white/5 to-white/[0.03]">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-500/15"><Icon className="h-6 w-6"/></div>
                    <div className="text-lg font-semibold">{title}</div>
                  </div>
                  <p className="pt-2 text-sm text-neutral-300">{desc}</p>
                </CardHeader>
                <CardFooter>
                  <a href="#contact" className="group inline-flex items-center text-emerald-300 hover:text-emerald-200">
                    Request availability <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </CardFooter>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* Capabilities */}
      <Section id="capabilities" className="py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-semibold md:text-4xl">Why Unity</h2>
              <ul className="mt-6 grid list-disc gap-3 pl-5 text-neutral-300">
                <li>24/7 schedulers for possessions and emergency faults</li>
                <li>Competence, fatigue and D&A tracked per shift</li>
                <li>Paperless onboarding and right‑to‑work verification</li>
                <li>Transparent pricing and simple digital timesheets</li>
                <li>National coverage, local teams</li>
              </ul>

              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {['PTS', 'IWA', 'COSS', 'SWL', 'MC/CC', 'D&A'].map((chip, i) => (
                  <div key={i} className="glass rounded-lg px-3 py-2 text-center text-sm text-neutral-200">{chip}</div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="glass rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <Shield className="mt-1 h-5 w-5 text-emerald-300" />
                  <div>
                    <h3 className="text-lg font-semibold">Safety built‑in</h3>
                    <p className="mt-1 text-sm text-neutral-300">Pre‑shift briefs, sign‑ons and close‑out captured digitally. Fatigue policies enforced. Toolbox talks delivered in‑app.</p>
                  </div>
                </div>
                <div className="mt-4 flex items-start gap-3">
                  <ClipboardList className="mt-1 h-5 w-5 text-emerald-300" />
                  <div>
                    <h3 className="text-lg font-semibold">Right people, right place</h3>
                    <p className="mt-1 text-sm text-neutral-300">Live competence matrix ensures only qualified staff are allocated to tasks and worksites.</p>
                  </div>
                </div>
                <div className="mt-4 flex items-start gap-3">
                  <Phone className="mt-1 h-5 w-5 text-emerald-300" />
                  <div>
                    <h3 className="text-lg font-semibold">One call does it</h3>
                    <p className="mt-1 text-sm text-neutral-300">Short‑notice cover handled fast — days, nights and weekends.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Compliance */}
      <Section id="compliance" className="py-20">
        <Container>
          <div className="flex items-center justify-between gap-6">
            <h2 className="text-3xl font-semibold md:text-4xl">Compliance</h2>
          </div>
          <p className="mt-3 max-w-2xl text-neutral-300">We work to Network Rail standards with Sentinel, PTS/IWA/COSS/SWL competencies, pre‑employment D&A, and robust fatigue management. GDPR‑compliant onboarding and right‑to‑work checks are standard.</p>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {['Sentinel Verified','PTS / IWA','COSS / SWL','MC / CC','Drug & Alcohol','GDPR / RTW'].map((pill, i) => (
              <div key={i} className="glass rounded-xl px-4 py-3 text-center text-sm">{pill}</div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Work */}
      <Section id="work" className="py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-semibold md:text-4xl">Recent work</h2>
            <a href="#contact" className="text-sm text-emerald-300">Need crews? Let’s talk →</a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {[1,2].map((card) => (
              <Card key={card} className="overflow-hidden bg-white/[0.035]">
                <CardContent className="p-0">
                  <div className="relative aspect-[16/9] w-full bg-gradient-to-br from-emerald-500/10 via-sky-500/10 to-fuchsia-500/10">
                    <div className="absolute inset-0 grid grid-cols-6 opacity-60">
                      {[...Array(6)].map((_, i) => (
                        <div key={i} className="relative">
                          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
                        </div>
                      ))}
                    </div>
                    <span className="absolute left-4 top-4 rounded-full bg-black/50 px-2.5 py-1 text-xs">Possession support</span>
                    <div className="absolute bottom-4 left-4 flex gap-2">
                      <div className="glass rounded-md px-3 py-1 text-xs">Night shift</div>
                      <div className="glass rounded-md px-3 py-1 text-xs">12 staff</div>
                    </div>
                  </div>
                </CardContent>
                <CardHeader>
                  <div className="text-lg font-semibold">Track maintenance — North West</div>
                  <p className="pt-1 text-sm text-neutral-300">Short‑notice weekend possession: COSS, lookouts and P‑Way teams supplied with full D&A and competency checks.</p>
                </CardHeader>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* Process */}
      <Section className="py-16">
        <Container>
          <h2 className="text-3xl font-semibold md:text-4xl">How we work</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-4">
            {[
              { n: '01', t: 'Brief', d: 'Tell us your possession plan or emergency requirement.' },
              { n: '02', t: 'Allocate', d: 'We schedule verified staff and issue digital briefs.' },
              { n: '03', t: 'Deliver', d: 'Crews arrive signed‑on, equipped and ready.' },
              { n: '04', t: 'Close‑out', d: 'Timesheets and reports signed, invoice issued.' },
            ].map((s, i) => (
              <div key={i} className="glass rounded-2xl p-6">
                <div className="text-sm text-neutral-400">{s.n}</div>
                <div className="mt-1 text-lg font-semibold">{s.t}</div>
                <div className="mt-2 text-sm text-neutral-300">{s.d}</div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Contact */}
      <Section id="contact" className="py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-semibold md:text-4xl">Request staff</h2>
              <p className="mt-2 max-w-xl text-neutral-300">Tell us what you need and when. Our schedulers will confirm availability within hours.</p>
              <form className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input placeholder="Your name" className="bg-white/5 rounded-md px-3 py-2 outline-none border border-white/10" />
                <input placeholder="Email" type="email" className="bg-white/5 rounded-md px-3 py-2 outline-none border border-white/10" />
                <input placeholder="Phone" className="bg-white/5 rounded-md px-3 py-2 outline-none border border-white/10" />
                <input placeholder="Location / Worksite" className="bg-white/5 rounded-md px-3 py-2 outline-none border border-white/10" />
                <textarea placeholder="Roles, numbers, dates & shift times" rows="5" className="sm:col-span-2 bg-white/5 rounded-md px-3 py-2 outline-none border border-white/10" />
                <div className="sm:col-span-2">
                  <Button size="lg" className="w-full sm:w-auto">Send request</Button>
                </div>
              </form>
              <p className="mt-3 text-xs text-neutral-400">By submitting you agree to our privacy policy. We’ll only use your details for scheduling and communication.</p>
            </div>
            <div className="lg:col-span-5">
              <div className="glass rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 text-emerald-300" />
                  <div>
                    <div className="font-semibold">Unity Rail Services Ltd</div>
                    <div className="text-sm text-neutral-300">Ferazzi House, Bridle Way, Liverpool L30 4UA</div>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-3"><Phone className="h-5 w-5 text-emerald-300" /><a href="tel:+441515550000" className="text-sm">+44 (0)151 555 0000</a></div>
                <div className="mt-2 flex items-center gap-3"><Mail className="h-5 w-5 text-emerald-300" /><a href="mailto:hello@unityrailservices.co.uk" className="text-sm">hello@unityrailservices.co.uk</a></div>
                <div className="mt-6 text-xs text-neutral-400">Replace the phone and email above with your real details.</div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10">
        <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <div className="grid h-8 w-8 place-items-center rounded-md bg-emerald-500/20">
              <Train className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-semibold tracking-wider">UNITY RAIL SERVICES LTD</div>
              <div className="text-xs text-neutral-400">© {new Date().getFullYear()} All rights reserved.</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 text-xs text-neutral-400">
            <a href="#" className="hover:text-neutral-200">Privacy</a>
            <a href="#" className="hover:text-neutral-200">Terms</a>
            <a href="#contact" className="hover:text-neutral-200">Contact</a>
          </div>
        </Container>
      </footer>
    </div>
  )
}
