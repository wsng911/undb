import { Get创建From分享DataStore } from "$houdini"
import type { LayoutLoad } from "./$types"

export const ssr = false
export const prerender = "auto"

export const load: LayoutLoad = async (event) => {
  const { shareId } = event.params

  const store = new Get创建From分享DataStore()

  await store.fetch({
    event,
    variables: { shareId },
  })

  return {
    store,
  }
}
