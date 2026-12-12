import { useEffect, useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@chirag127/oriz-shell/ui/tabs'
import { HashPanel } from './HashPanel'
import { HmacPanel } from './HmacPanel'
import { CodecPanel } from './CodecPanel'
import { RandomPanel } from './RandomPanel'

type Tab = 'hash' | 'hmac' | 'codec' | 'random'
const TABS: { id: Tab; label: string }[] = [
  { id: 'hash', label: 'HASH' },
  { id: 'hmac', label: 'HMAC' },
  { id: 'codec', label: 'BASE64/HEX' },
  { id: 'random', label: 'RANDOM' },
]

export default function Vault() {
  const [tab, setTab] = useState<Tab>('hash')
  useEffect(() => {
    const sync = () => {
      const h = location.hash.slice(1)
      if (TABS.some((t) => t.id === h)) setTab(h as Tab)
    }
    sync()
    addEventListener('hashchange', sync)
    return () => removeEventListener('hashchange', sync)
  }, [])
  return (
    <Tabs value={tab} onValueChange={(v) => setTab(v as Tab)} className="gap-4">
      <TabsList aria-label="tools" className="h-auto flex-wrap justify-start">
        {TABS.map((t) => (
          <TabsTrigger key={t.id} value={t.id} className="px-4 py-2">
            {t.label}
          </TabsTrigger>
        ))}
      </TabsList>
      <TabsContent value="hash"><HashPanel /></TabsContent>
      <TabsContent value="hmac"><HmacPanel /></TabsContent>
      <TabsContent value="codec"><CodecPanel /></TabsContent>
      <TabsContent value="random"><RandomPanel /></TabsContent>
    </Tabs>
  )
}
