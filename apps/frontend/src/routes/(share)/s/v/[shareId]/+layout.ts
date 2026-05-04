import { GetView分享DataStore } from "$houdini"
import type { LayoutLoad } from "./$types"

export const prerender = "auto"

export const load: LayoutLoad = async (event) => {
  const getView分享Data = new GetView分享DataStore()

  await getView分享Data.fetch({ event, variables: { shareId: event.params.shareId } })

  return {
    getView分享Data,
  }
}
