import type { I分享Target } from "@undb/share"
import { MaybeCondition分组 } from "@undb/table"
import { getContext, setContext } from "svelte"
import { writable } from "svelte/store"

export interface I分享 {
  enabled: boolean
  id: string
  target: I分享Target
}

export const create分享Store = () => {
  const { subscribe, update } = writable<Map<string, I分享>>(new Map())

  return {
    subscribe,
    set: (id: string, share: I分享) => update((shares) => shares.set(id, share)),
  }
}

export const shareStore = create分享Store()

const shareIdContext = "shareId"

export const set分享Id = (shareId: string) => {
  setContext(shareIdContext, shareId)
}

export const get分享Id = () => {
  return getContext<string | undefined>(shareIdContext)
}

export const getIs分享 = () => {
  return !!get分享Id()
}

export const create分享FilterStore = () => {
  const { subscribe, update, set } = writable<MaybeCondition分组<any> | undefined>(undefined)

  return {
    subscribe,
    set,
    update,
  }
}

export const shareFilterStore = create分享FilterStore()
