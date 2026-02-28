import axios from 'axios'

export async function getOverview() {
  const base = process.env.RAILS_BASE_URL
  const token = process.env.RAILS_ADMIN_TOKEN

  if (!base) throw new Error('RAILS_BASE_URL is not set')
  if (!token) throw new Error('RAILS_ADMIN_TOKEN is not set')

  const url = `${base}/api/admin/overview`
  console.log('railsClient -> GET', url)

  const res = await axios.get(url, {
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
    timeout: 5000,
    proxy: false, // <-- важно, если в системе есть proxy env
    maxRedirects: 0
  })

  console.log('railsClient <- status', res.status)
  return res.data
}
