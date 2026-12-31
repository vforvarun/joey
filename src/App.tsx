import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Welcome } from './pages/Welcome'
import { World } from './pages/World'
import { Quiz } from './pages/play/Quiz'
import { Alphabet } from './pages/play/Alphabet'
import { WriteHome, WriteLetter } from './pages/play/Write'
import { Share } from './pages/play/Share'
import { Sort } from './pages/play/Sort'
import { StoriesHome, StoryReader } from './pages/play/Stories'
import { Chat } from './pages/play/Chat'
import { CountingHome, CountingGame } from './pages/play/Counting'
import { Stickers } from './pages/play/Stickers'
import { Gate, GrownRoute } from './pages/grown/Gate'
import { GrownHome } from './pages/grown/GrownHome'
import { MeetingPage } from './pages/grown/Meeting'
import { ChecklistPage } from './pages/grown/Checklist'
import { CurriculumPage } from './pages/grown/Curriculum'
import { ProgressPage } from './pages/grown/Progress'
import { SettingsPage } from './pages/grown/Settings'
import { AboutPage } from './pages/grown/About'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/" element={<Home />} />
          <Route path="/letters" element={<World id="letters" />} />
          <Route path="/numbers" element={<World id="numbers" />} />
          <Route path="/me" element={<World id="me" />} />
          <Route path="/play/:id" element={<Quiz />} />
          <Route path="/alphabet" element={<Alphabet />} />
          <Route path="/write" element={<WriteHome />} />
          <Route path="/write/:what" element={<WriteLetter />} />
          <Route path="/share" element={<Share />} />
          <Route path="/sort" element={<Sort />} />
          <Route path="/stories" element={<StoriesHome />} />
          <Route path="/stories/:id" element={<StoryReader />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/counting" element={<CountingHome />} />
          <Route path="/counting/:mode" element={<CountingGame />} />
          <Route path="/stickers" element={<Stickers />} />
          <Route path="/gate" element={<Gate />} />
          <Route element={<GrownRoute />}>
            <Route path="/grown" element={<GrownHome />} />
            <Route path="/grown/meeting" element={<MeetingPage />} />
            <Route path="/grown/checklist" element={<ChecklistPage />} />
            <Route path="/grown/curriculum" element={<CurriculumPage />} />
            <Route path="/grown/progress" element={<ProgressPage />} />
            <Route path="/grown/settings" element={<SettingsPage />} />
            <Route path="/grown/about" element={<AboutPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
