import MockAdapter from 'axios-mock-adapter'
import client from '@/api/client'
import {
  LOGIN_RESPONSE,
  PERMITTED_PAGES_RESPONSE,
  ALL_PAGES,
  USERS_RESPONSE,
  REGISTER_USER_RESPONSE,
  TOGGLE_STATUS_RESPONSE,
  ROLES_RESPONSE,
  NON_ADMIN_ROLES_RESPONSE,
  CREATE_ROLE_RESPONSE,
  getTransactionsResponse,
  getTLFResponse,
  getAuditResponse,
} from './mockData'

/**
 * Install all API mocks onto the shared axios client.
 * Called once in main.jsx when VITE_MOCK_API === 'true'.
 *
 * Simulates realistic network delay (300–600 ms) so loading states are visible.
 */
export function setupMocks() {
  const mock = new MockAdapter(client, { delayResponse: 500 })

  const delay = (ms) => new Promise((r) => setTimeout(r, ms))

  // ── Auth ────────────────────────────────────────────────────────────────
  // Accept any username/password. Wrong credentials only if username === 'wrong'
  mock.onPost('/users/login').reply(async (config) => {
    const { username } = JSON.parse(config.data)
    if (username === 'wrong') {
      return [400, { statusCode: 400, message: 'Invalid username or password', data: null }]
    }
    return [201, LOGIN_RESPONSE]
  })

  // ── Pages ────────────────────────────────────────────────────────────────
  mock.onGet('/pages/permitted').reply(200, PERMITTED_PAGES_RESPONSE)
  mock.onGet('/pages/all').reply(200, ALL_PAGES)
  mock.onGet('/pages/active').reply(200, ALL_PAGES)

  // ── Users ────────────────────────────────────────────────────────────────
  mock.onGet('/users/getall').reply(200, USERS_RESPONSE)
  mock.onPost('/users/register').reply(201, REGISTER_USER_RESPONSE)

  // Match any PATCH /users/:id/toggle-status
  mock.onPatch(/\/users\/\d+\/toggle-status/).reply(200, TOGGLE_STATUS_RESPONSE)

  // ── Roles ────────────────────────────────────────────────────────────────
  mock.onGet('/roles/all').reply(200, ROLES_RESPONSE)
  mock.onGet('/roles/non-admin').reply(200, NON_ADMIN_ROLES_RESPONSE)
  mock.onPost('/roles/create').reply(201, CREATE_ROLE_RESPONSE)

  // ── Transactions ─────────────────────────────────────────────────────────
  mock.onPost('/transaction-reports/all').reply((config) => {
    const body = JSON.parse(config.data || '{}')
    return [200, getTransactionsResponse(body.pageNumber ?? 1, body.pageSize ?? 10)]
  })

  // ── TLF Reports ──────────────────────────────────────────────────────────
  mock.onPost('/transaction-reports/tlf-reports').reply((config) => {
    const body = JSON.parse(config.data || '{}')
    return [200, getTLFResponse(body.pageNumber ?? 1, body.pageSize ?? 10)]
  })

  // TLF export — return a tiny CSV/TXT blob
  mock.onPost('/transaction-reports/tlf-reports/export-csv').reply(() => {
    const csv =
      'TransactionId,RequestType,Timestamp,Amount\n' +
      'TLF0000700000,DEBIT,2024-05-01T10:00:00Z,12500.00\n' +
      'TLF0000700001,CREDIT,2024-05-01T11:00:00Z,8750.50\n'
    return [200, csv, { 'content-disposition': 'attachment; filename="tlf-report.csv"', 'content-type': 'text/csv' }]
  })

  mock.onPost('/transaction-reports/tlf-reports/export-txt').reply(() => {
    const txt =
      'TLF REPORT\n' +
      '----------\n' +
      'TLF0000700000  DEBIT   2024-05-01T10:00:00Z  12500.00\n' +
      'TLF0000700001  CREDIT  2024-05-01T11:00:00Z   8750.50\n'
    return [200, txt, { 'content-disposition': 'attachment; filename="tlf-report.txt"', 'content-type': 'text/plain' }]
  })

  // ── Audit ─────────────────────────────────────────────────────────────────
  mock.onPost('/audit/logs').reply((config) => {
    const body = JSON.parse(config.data || '{}')
    return [200, getAuditResponse(body.pageNumber ?? 1, body.pageSize ?? 15)]
  })

  // User activity
  mock.onGet(/\/audit\/user-activity\/\d+/).reply(200, getAuditResponse(1, 20))

  // ── Catch-all: passthrough for anything not mocked ───────────────────────
  mock.onAny().passThrough()

  console.info(
    '%c[Mock API] All endpoints mocked. Set VITE_MOCK_API=false to use real backend.',
    'color: #2563eb; font-weight: bold'
  )

  return mock
}
