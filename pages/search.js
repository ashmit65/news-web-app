import { useRouter } from 'next/router'
import Home from '../src/components/Home'

export default function SearchPage() {
  const router = useRouter()
  const { q } = router.query
  return <Home q={q || 'All'} />
}
