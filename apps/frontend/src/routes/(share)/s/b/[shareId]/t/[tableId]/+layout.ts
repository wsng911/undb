import { GetBaseTable分享DataStore } from "$houdini"
import type { LayoutLoad } from "./$types"

export const prerender = "auto"

export const load: LayoutLoad = async (event) => {
  const getBaseTable分享Data = new GetBaseTable分享DataStore()

  const { shareId, tableId } = event.params

  await getBaseTable分享Data.fetch({
    event,
    variables: { shareId, tableId },
  })

  return {
    getBaseTable分享Data,
  }
}
