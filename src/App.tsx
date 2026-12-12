import { Box } from '@chakra-ui/react'
import { Masthead } from './components/Masthead'
import { Hero } from './components/Hero'
import { Ledger } from './components/Ledger'
import { Method } from './components/Method'
import { Trades } from './components/Trades'
import { Contact } from './components/Contact'

export default function App() {
  return (
    <Box minH="100vh">
      <Masthead />
      <Box as="main">
        <Hero />
        <Ledger />
        <Method />
        <Trades />
        <Contact />
      </Box>
    </Box>
  )
}
