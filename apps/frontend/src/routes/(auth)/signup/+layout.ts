import { GetSignup设置Store } from "$houdini"
import { redirect } from "@sveltejs/kit"
import type { LayoutLoad } from "./$types"

export const load: LayoutLoad = async (event) => {
  const store = new GetSignup设置Store()

  const data = await store.fetch({ policy: "NetworkOnly" })
  const invitationId = event.url.searchParams.get("invitationId")

  const registrationEnabled = !!data.data?.settings?.registration?.enabled
  if (!registrationEnabled && !invitationId) {
    throw redirect(302, "/login")
  }

  return {
    registrationEnabled,
    oauth: data.data?.settings?.oauth,
  }
}
