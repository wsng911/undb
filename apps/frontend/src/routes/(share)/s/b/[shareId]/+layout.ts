import { Get分享BaseDataStore } from "$houdini"
import type { LayoutLoad } from "./$types"

export const prerender = "auto"

export const load: LayoutLoad = async (event) => {
  const shareId = event.params.shareId
  event.depends(`undb:base:${shareId}`)

  const get分享BaseStore = new Get分享BaseDataStore()
  await get分享BaseStore.fetch({ event, variables: { shareId }, policy: "NetworkOnly" })

  return {
    get分享BaseStore,
  }
}
