import { GetLoginWithOtp设置Store } from "$houdini"
import type { LayoutLoad } from "./$types"

export const load: LayoutLoad = async () => {
  const store = new GetLoginWithOtp设置Store()

  const data = await store.fetch({ policy: "NetworkOnly" })
  const otpEnabled = !!data.data?.settings?.auth?.otp?.enabled

  return {
    otpEnabled,
  }
}
