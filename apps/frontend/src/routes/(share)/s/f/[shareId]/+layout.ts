import { GetForm分享DataStore } from "$houdini"
import type { LayoutLoad } from "./$types"

export const prerender = "auto"

export const load: LayoutLoad = async (event) => {
  const getForm分享Data = new GetForm分享DataStore()

  await getForm分享Data.fetch({ event, variables: { shareId: event.params.shareId } })

  return {
    getForm分享Data,
  }
}
