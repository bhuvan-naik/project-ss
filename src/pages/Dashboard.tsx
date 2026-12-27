import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Plus } from 'lucide-react'
import Community from '../components/dashboard/Community'
import MyRoofs from '../components/dashboard/MyRoofs'
import { ButtonLink } from '../components/ui/Button'
import PageHeader from '../components/ui/PageHeader'
import Tabs from '../components/ui/Tabs'
import { getSaved, removeSaved, updateSaved } from '../utils/storage'

const TABS = [{ id: 'roofs', label: 'My roofs' }, { id: 'community', label: 'Community' }] as const
type TabId = (typeof TABS)[number]['id']

export default function Dashboard() {
  const [params, setParams] = useSearchParams()
  const tab: TabId = params.get('tab') === 'community' ? 'community' : 'roofs'
  const [roofs, setRoofs] = useState(getSaved)
  const [failed, setFailed] = useState(false)
  const apply = (ok: boolean) => { setFailed(!ok); setRoofs(getSaved()) }

  return (
    <div className="space-y-6">
      <PageHeader title="Dashboard" action={<ButtonLink to="/calculator"><Plus className="h-4 w-4" aria-hidden />Add a roof</ButtonLink>}>
        Track the roofs you’ve worked out and see how they add up.
      </PageHeader>
      <Tabs label="Dashboard views" tabs={TABS} value={tab} onChange={(id) => setParams(id === 'roofs' ? {} : { tab: id }, { replace: true })} />
      {failed && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">That change could not be saved. Browser storage may be full or turned off.</p>}
      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
        {tab === 'roofs'
          ? <MyRoofs roofs={roofs} onRename={(id, label) => apply(updateSaved(id, { label }))} onDelete={(id) => apply(removeSaved(id))} />
          : <Community roofs={roofs} />}
      </div>
    </div>
  )
}
