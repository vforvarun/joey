import { useRef, useState } from 'react'
import { Download, Upload, RotateCcw } from 'lucide-react'
import { Page, PageHeader, Card, Button } from '../../components/ui'
import { useStore } from '../../lib/store'
import { say, hasClip, useDeviceVoices, autoVoice, isHighQuality } from '../../lib/voice'
import { SAY } from '../../data/phrases'

function Row({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-3 border-b border-line py-4 last:border-0">
      <div className="min-w-0 flex-1">
        <div className="font-semibold">{title}</div>
        {sub && <div className="text-sm text-ink-soft">{sub}</div>}
      </div>
      <div>{children}</div>
    </div>
  )
}
function Seg<T extends string | number>({ value, options, onChange }: { value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <div className="flex rounded-2xl bg-cream p-1">
      {options.map(([v, l]) => (
        <button key={String(v)} onClick={() => onChange(v)} className={`rounded-xl px-3 py-1.5 text-sm font-semibold ${value === v ? 'bg-white shadow' : 'text-ink-soft'}`}>
          {l}
        </button>
      ))}
    </div>
  )
}
// Apple's novelty voices (Bubbles, Zarvox…) aren't useful for a child learning to listen
const NOVELTY = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|junior|ralph|fred|kathy|grandma|grandpa|eddy|flo|reed|rocko|sandy|shelley)\b/i
const REGION: Record<string, string> = { AU: 'Australia', GB: 'UK', US: 'US', IE: 'Ireland', IN: 'India', NZ: 'New Zealand', ZA: 'South Africa', CA: 'Canada', SG: 'Singapore' }
const regionOf = (lang: string) => REGION[lang.split(/[-_]/)[1]?.toUpperCase() ?? ''] ?? lang

function DeviceVoiceRow() {
  const s = useStore()
  const all = useDeviceVoices()
  const voices = all.filter((v) => !NOVELTY.test(v.name))
  const auto = autoVoice()
  const value = voices.some((v) => v.voiceURI === s.profile.deviceVoice) ? s.profile.deviceVoice : ''
  const label = (v: SpeechSynthesisVoice) => `${v.name.replace(/\s*\((enhanced|premium)\)/i, '')} · ${regionOf(v.lang)}${isHighQuality(v) ? ' · better quality' : ''}`
  const pick = (uri: string) => {
    s.setProfile({ deviceVoice: uri })
    setTimeout(() => say(SAY.hello), 100)
  }
  return (
    <div className="border-b border-line py-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1">
          <div className="font-semibold">Device voice</div>
          <div className="text-sm text-ink-soft">The voice Joey speaks with. Pick one and Joey says hello.</div>
        </div>
        {voices.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            <select value={value} onChange={(e) => pick(e.target.value)} className={`max-w-[20rem] bg-white ${input}`} aria-label="Device voice">
              <option value="">Automatic{auto ? ` (${label(auto)})` : ''}</option>
              {voices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {label(v)}
                </option>
              ))}
            </select>
            <Button variant="secondary" onClick={() => say(SAY.hello)}>
              ▶ Try
            </Button>
          </div>
        ) : (
          <div className="text-sm text-ink-soft">No English voices found on this device.</div>
        )}
      </div>
      <p className="mt-2 text-xs text-ink-soft">
        On iPad and iPhone, web apps like Joey can only use the voices that come built in. Voices you download in Settings → Accessibility → Spoken Content (such as Matilda Premium) don’t appear here, and the voice chosen there doesn’t change Joey’s voice. That’s an Apple limit.
      </p>
    </div>
  )
}

const input = 'rounded-xl border-2 border-line px-3 py-2 font-semibold outline-none focus:border-violet'

export function SettingsPage() {
  const s = useStore()
  const p = s.profile
  const file = useRef<HTMLInputElement>(null)
  const [msg, setMsg] = useState('')
  const [confirm, setConfirm] = useState(false)
  const recorded = hasClip(SAY.hello)
  return (
    <Page className="max-w-3xl">
      <PageHeader title="Settings" back="/grown" emoji="⚙️" />
      <Card className="px-5">
        <Row title="Child’s first name" sub="Shown on the home screen and used for name tracing">
          <input value={p.name} onChange={(e) => s.setProfile({ name: e.target.value })} className={`w-40 ${input}`} />
        </Row>
        <Row title="Date you’re getting ready for" sub="Shows a countdown and the four-week plan">
          <div className="flex flex-wrap gap-2">
            <input value={p.keyDateLabel} onChange={(e) => s.setProfile({ keyDateLabel: e.target.value })} className={`w-44 ${input}`} aria-label="What is it" />
            <input type="date" value={p.keyDate} onChange={(e) => s.setProfile({ keyDate: e.target.value })} className={input} aria-label="Date" />
          </div>
        </Row>
        {recorded && (
          <Row title="Joey’s voice" sub="Natural = recorded voice; Device = your device’s built-in voice">
            <Seg value={p.voice} options={[['natural', 'Natural'], ['device', 'Device']]} onChange={(v) => (s.setProfile({ voice: v }), setTimeout(() => say(SAY.hello), 100))} />
          </Row>
        )}
        <Row title="Handwriting style" sub="For tracing. Victorian Modern Cursive is the sloped school style with exit flicks; ask the school which they use.">
          <Seg value={p.hand} options={[['print', 'Print'], ['vmc', 'Vic Modern Cursive']]} onChange={(v) => s.setProfile({ hand: v })} />
        </Row>
        <DeviceVoiceRow />
        <Row title="Speech speed" sub="Slower speech can help when learning new words">
          <Seg value={p.rate} options={[[0.85, 'Slower'], [1, 'Normal']]} onChange={(v) => (s.setProfile({ rate: v }), setTimeout(() => say(SAY.hello), 100))} />
        </Row>
        <Row title="Sound effects">
          <Seg value={p.sound ? 'on' : 'off'} options={[['on', 'On'], ['off', 'Off']]} onChange={(v) => s.setProfile({ sound: v === 'on' })} />
        </Row>
      </Card>
      <Card className="mt-4 p-5">
        <div className="font-semibold">Move progress to another device</div>
        <p className="text-sm text-ink-soft">Progress is saved on this device only. Download a file and load it on another device.</p>
        <div className="mt-3 flex flex-wrap gap-3">
          <Button
            variant="secondary"
            onClick={() => {
              const a = document.createElement('a')
              a.href = URL.createObjectURL(new Blob([localStorage.getItem('joey-v1') ?? '{}'], { type: 'application/json' }))
              a.download = `joey-progress-${new Date().toISOString().slice(0, 10)}.json`
              a.click()
            }}
          >
            <Download size={18} /> Save progress file
          </Button>
          <Button variant="secondary" onClick={() => file.current?.click()}>
            <Upload size={18} /> Load progress
          </Button>
          <input ref={file} type="file" accept=".json,application/json" className="hidden" onChange={async (e) => e.target.files?.[0] && setMsg(s.importAll(await e.target.files[0].text()) ? 'Progress loaded ✓' : 'That doesn’t look like a Joey progress file.')} />
        </div>
        {msg && <div className="mt-3 rounded-xl bg-mint-soft p-3 text-sm font-semibold">{msg}</div>}
      </Card>
      <Card className="mt-4 p-5">
        <div className="font-semibold">Install as an app</div>
        <ul className="mt-1 list-disc pl-5 text-sm text-ink-soft">
          <li>
            <b className="text-ink">iPad / iPhone (Safari):</b> Share → “Add to Home Screen”.
          </li>
          <li>
            <b className="text-ink">Android / Windows (Chrome or Edge):</b> menu → “Install app”.
          </li>
        </ul>
        <p className="mt-1 text-sm text-ink-soft">Once installed, Joey works offline.</p>
        <div className="mt-4 border-t border-line pt-4">
          {!confirm ? (
            <button onClick={() => setConfirm(true)} className="inline-flex items-center gap-2 text-sm font-semibold text-coral">
              <RotateCcw size={16} /> Reset everything
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-semibold text-coral">Delete all progress on this device?</span>
              <Button variant="danger" className="px-3 py-2 text-sm" onClick={() => (s.resetAll(), setConfirm(false))}>
                Yes, reset
              </Button>
              <Button variant="ghost" className="px-3 py-2 text-sm" onClick={() => setConfirm(false)}>
                Cancel
              </Button>
            </div>
          )}
        </div>
      </Card>
    </Page>
  )
}
