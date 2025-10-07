import { useRouter } from 'next/router'
import Home from '../src/components/Home'

export default function CategoryPage() {
  const router = useRouter()
  const { category } = router.query
  return <Home q={category || 'All'} />
}
