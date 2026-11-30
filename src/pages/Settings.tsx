import SettingsForm from '../components/SettingsForm'
import { getSettings,saveSettings } from '../lib/storage'
export default function Settings(){return <div className="shell page"><span className="eyebrow">Optional AI Mode</span><h1 className="section-title mt-2">Settings</h1><p className="muted max-w-2xl mt-3 mb-8 leading-7">Demo Mode needs no setup. To use an OpenAI-compatible model for interview questions and grading, add your own provider details below.</p><SettingsForm initial={getSettings()} onSave={saveSettings}/></div>}
