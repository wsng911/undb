import { DataService } from "@undb/data-service"
import type { Option } from "@undb/domain"
import {
  Field,
  FieldValueFactory,
  RecordComositeSpecification,
  RecordDO,
  TableDo,
  type IRecordValues,
  type 记录,
} from "@undb/table"
import { getContext, setContext } from "svelte"
import { derived, writable } from "svelte/store"
import { queryParam, ssp } from "sveltekit-search-params"

type RecordStore = {
  lastUpdatedAt: number
  ids: string[]
  records: Map<string, RecordDO>
}

export const create记录Store = () => {
  const store = writable<RecordStore>({ lastUpdatedAt: 0, ids: [], records: new Map() })
  const data = writable<any[]>([])

  const { subscribe, set, update } = store

  const upsert记录 = (records: 记录) => {
    store.update((store) => {
      for (const record of records) {
        const id = record.id.value
        if (store.records.has(id)) {
          store.records.set(id, record)
          store.records = store.records
          data.update((data) => data.map((d) => (d.id === id ? record.flatten() : d)))
        } else {
          store.records.set(id, record)
          store.ids.push(id)
          data.update((data) => {
            data.push(record.flatten())
            return data
          })
        }
      }
      return store
    })
  }

  const setRecord = (record: RecordDO) => {
    return store.update((store) => {
      if (store.records.has(record.id.value)) {
        store.records.set(record.id.value, record)
        store.records = store.records
        data.update((data) => {
          return data.map((d) => (d.id === record.id.value ? record.flatten() : d))
        })
        return store
      } else {
        store.records.set(record.id.value, record)
        store.records = store.records
        store.ids.push(record.id.value)
        data.update((data) => {
          data.push(record.flatten())
          return data
        })
        return store
      }
    })
  }

  const setRecordValue = (id: string, field: Field, value: any) => {
    const v = FieldValueFactory.fromJSON(field, value).into(undefined)
    if (!v) return

    return store.update((store) => {
      if (store.records.has(id)) {
        data.update((data) => {
          const updated = data.map((d) => (d.id === id ? { ...d, [field.id.value]: v.value } : d))
          return updated
        })
        const record = store.records.get(id)!
        record.values.setValue(field.id, v)
        store.records.set(record.id.value, record)
        store.records = store.records
      }
      return store
    })
  }

  const set记录 = (initial记录: 记录, lastUpdatedAt: number) => {
    return store.update((store) => {
      if (store.lastUpdatedAt >= lastUpdatedAt) {
        return store
      }
      const ids: string[] = []
      const records = new Map<string, RecordDO>()
      for (const record of initial记录) {
        ids.push(record.id.value)
        records.set(record.id.value, record)
      }

      data.set(initial记录.records.map((record) => record.flatten()))

      return {
        lastUpdatedAt,
        ids,
        records,
      }
    })
  }

  const records = derived(store, ($store) => $store.ids.map((id) => $store.records.get(id)!))
  const hasRecord = derived(store, ($store) => !!$store.records.size)
  const count = derived(store, ($store) => $store.ids.length)

  const invalidateRecord = async (dataService: DataService, table: TableDo, recordId: string, viewId?: string) => {
    const view = viewId ? table.views.getViewById(viewId) : undefined
    const result = await dataService.records.getRecordById({
      tableId: table.id.value,
      id: recordId,
      viewId: view?.id.value,
    })
    const record = (result as any)?.record
    if (!record) return
    const r = RecordDO.fromJSON(table, record)
    setRecord(r)
  }

  const get记录 = derived(store, ($store) => (spec: Option<RecordComositeSpecification>) => {
    return [...$store.records.values()].filter((record) => (spec.isSome() ? spec.unwrap().isSatisfiedBy(record) : true))
  })

  const clear记录 = () => {
    store.set({ lastUpdatedAt: 0, ids: [], records: new Map() })
    data.set([])
  }

  const deleteRecord = (id: string) => {
    store.update((store) => {
      store.records.delete(id)
      data.update((data) => data.filter((d) => d.id !== id))
      store.records = store.records
      store.ids = store.ids.filter((id) => id !== id)
      return store
    })
  }

  return {
    set,
    update,
    subscribe,

    setRecord,
    set记录,
    setRecordValue,
    hasRecord,
    count,
    upsert记录,
    get记录,

    deleteRecord,

    records,
    data,
    invalidateRecord,
    clear记录,
  }
}

export type 记录Store = ReturnType<typeof create记录Store>

export const defaultRecordValues = queryParam<IRecordValues>("rv", ssp.object())

export function set记录Store(store: 记录Store) {
  setContext("records", store)
}

export function get记录Store() {
  return getContext<记录Store>("records")
}

export const r = queryParam("r", ssp.string(), { pushHistory: false })
