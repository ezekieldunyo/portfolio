import Intro from '../sections/Intro'
import Projects from '../sections/Projects'
import About from '../sections/About'
import Contact from '../sections/Contact'
import { homeMeta } from '../data/pageMeta'
import usePageMeta from '../hooks/usePageMeta'

// Homepage: intro, projects, about, contact (the order set in docs/DESIGN.md).
export default function Home() {
  usePageMeta(homeMeta)
  return (
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-14">
      <Intro />
      <Projects />
      <About />
      <Contact />
    </div>
  )
}
