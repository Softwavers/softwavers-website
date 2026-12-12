import { Box } from '@chakra-ui/react'
import { Masthead } from './components/Masthead'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { Method } from './components/Method'
import { Extras } from './components/Extras'
import { Work } from './components/Work'
import { Contact } from './components/Contact'

export default function App() {
  return (
    <Box minH="100vh">
      <Masthead />
      <Box as="main">
        <Hero />
        <Services />
        <Method />
        <Extras />
        <Work />
        <Contact />
      </Box>
    </Box>
  )
}
