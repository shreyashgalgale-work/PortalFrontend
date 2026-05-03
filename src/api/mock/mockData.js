// ─────────────────────────────────────────────────────────────────────────────
// MOCK JWT token — far-future exp (year 2286), parseable by jwt-decode.
// Header:  {"alg":"HS256","typ":"JWT"}
// Payload: {"sub":"1","username":"admin","role":"Admin","RoleId":"1","exp":9999999999,"iat":1714665600}
// ─────────────────────────────────────────────────────────────────────────────
const MOCK_TOKEN =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9' +
  '.eyJzdWIiOiIxIiwidXNlcm5hbWUiOiJhZG1pbiIsInJvbGUiOiJBZG1pbiIsIlJvbGVJZCI6IjEiLCJleHAiOjk5OTk5OTk5OTksImlhdCI6MTcxNDY2NTYwMH0' +
  '.mock_signature_not_verified_on_client'

// ─────────────────────────────────────────────────────────────────────────────
// Permitted Pages (returned in login & /pages/permitted)
// ─────────────────────────────────────────────────────────────────────────────
export const PERMITTED_PAGES = [
  { pageId: 1, pageName: 'Dashboard',        pageUrl: '/dashboard' },
  { pageId: 2, pageName: 'Transactions',     pageUrl: '/reports/transactions' },
  { pageId: 3, pageName: 'TLF Reports',      pageUrl: '/reports/tlf-reports' },
  { pageId: 4, pageName: 'User Management',  pageUrl: '/admin/users' },
  { pageId: 5, pageName: 'Role Management',  pageUrl: '/admin/roles' },
  { pageId: 6, pageName: 'Audit',            pageUrl: '/admin/audit' },
]

// ─────────────────────────────────────────────────────────────────────────────
// Login
// ─────────────────────────────────────────────────────────────────────────────
export const LOGIN_RESPONSE = {
  statusCode: 201,
  message: 'User logged in successfully',
  data: {
    userId: 1,
    username: 'admin',
    email: 'admin@selcom.com',
    firstName: 'Admin',
    lastName: 'User',
    role: 'Admin',
    roleId: 1,
    isActive: true,
    token: MOCK_TOKEN,
    permittedPages: PERMITTED_PAGES,
  },
}

// ─────────────────────────────────────────────────────────────────────────────
// All Pages (admin)
// ─────────────────────────────────────────────────────────────────────────────
export const ALL_PAGES = {
  statusCode: 200,
  message: 'Pages retrieved successfully',
  data: [
    { pageId: 1, pageName: 'Dashboard',       pageUrl: '/dashboard',             isActive: true, createdAt: '2024-01-01T00:00:00Z' },
    { pageId: 2, pageName: 'Transactions',    pageUrl: '/reports/transactions',  isActive: true, createdAt: '2024-01-01T00:00:00Z' },
    { pageId: 3, pageName: 'TLF Reports',     pageUrl: '/reports/tlf-reports',   isActive: true, createdAt: '2024-01-01T00:00:00Z' },
    { pageId: 4, pageName: 'User Management', pageUrl: '/admin/users',           isActive: true, createdAt: '2024-01-01T00:00:00Z' },
    { pageId: 5, pageName: 'Role Management', pageUrl: '/admin/roles',           isActive: true, createdAt: '2024-01-01T00:00:00Z' },
    { pageId: 6, pageName: 'Audit',           pageUrl: '/admin/audit',           isActive: true, createdAt: '2024-01-01T00:00:00Z' },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// Permitted Pages response
// ─────────────────────────────────────────────────────────────────────────────
export const PERMITTED_PAGES_RESPONSE = {
  statusCode: 200,
  message: 'Permitted pages retrieved successfully',
  data: PERMITTED_PAGES,
}

// ─────────────────────────────────────────────────────────────────────────────
// Users
// ─────────────────────────────────────────────────────────────────────────────
export const USERS_RESPONSE = {
  statusCode: 200,
  message: 'Users retrieved successfully',
  data: [
    {
      id: 1,
      username: 'admin',
      email: 'admin@selcom.com',
      firstName: 'Admin',
      lastName: 'User',
      passwordHash: '***',
      roleId: 1,
      role: 'Admin',
      isActive: true,
      createdAt: '2024-01-01T08:00:00Z',
      updatedAt: null,
    },
    {
      id: 2,
      username: 'john.doe',
      email: 'john.doe@selcom.com',
      firstName: 'John',
      lastName: 'Doe',
      passwordHash: '***',
      roleId: 2,
      role: 'Report Viewer',
      isActive: true,
      createdAt: '2024-02-15T09:30:00Z',
      updatedAt: null,
    },
    {
      id: 3,
      username: 'jane.smith',
      email: 'jane.smith@selcom.com',
      firstName: 'Jane',
      lastName: 'Smith',
      passwordHash: '***',
      roleId: 2,
      role: 'Report Viewer',
      isActive: false,
      createdAt: '2024-03-10T11:00:00Z',
      updatedAt: '2024-04-01T14:00:00Z',
    },
    {
      id: 4,
      username: 'ravi.kumar',
      email: 'ravi.kumar@selcom.com',
      firstName: 'Ravi',
      lastName: 'Kumar',
      passwordHash: '***',
      roleId: 3,
      role: 'Operator',
      isActive: true,
      createdAt: '2024-04-05T10:15:00Z',
      updatedAt: null,
    },
    {
      id: 5,
      username: 'priya.m',
      email: 'priya.m@selcom.com',
      firstName: 'Priya',
      lastName: 'Maheshwari',
      passwordHash: '***',
      roleId: 3,
      role: 'Operator',
      isActive: true,
      createdAt: '2024-05-20T08:45:00Z',
      updatedAt: null,
    },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// Register User
// ─────────────────────────────────────────────────────────────────────────────
export const REGISTER_USER_RESPONSE = {
  statusCode: 201,
  message: 'User registered successfully',
  data: { userId: 6, username: 'new.user' },
}

// ─────────────────────────────────────────────────────────────────────────────
// Toggle User Status
// ─────────────────────────────────────────────────────────────────────────────
export const TOGGLE_STATUS_RESPONSE = {
  statusCode: 200,
  message: 'User status toggled successfully',
  data: { userId: 2, isActive: false },
}

// ─────────────────────────────────────────────────────────────────────────────
// Roles
// ─────────────────────────────────────────────────────────────────────────────
export const ROLES_RESPONSE = {
  statusCode: 200,
  message: 'Roles retrieved successfully',
  data: [
    {
      roleId: 1,
      roleName: 'Admin',
      roleDescription: 'Full system access',
      isActive: true,
      pageCount: 6,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: null,
      createdBy: 'system',
    },
    {
      roleId: 2,
      roleName: 'Report Viewer',
      roleDescription: 'Can view transaction and TLF reports',
      isActive: true,
      pageCount: 3,
      createdAt: '2024-01-10T00:00:00Z',
      updatedAt: null,
      createdBy: 'admin',
    },
    {
      roleId: 3,
      roleName: 'Operator',
      roleDescription: 'Can view transactions only',
      isActive: true,
      pageCount: 2,
      createdAt: '2024-02-01T00:00:00Z',
      updatedAt: null,
      createdBy: 'admin',
    },
  ],
}

export const NON_ADMIN_ROLES_RESPONSE = {
  ...ROLES_RESPONSE,
  data: ROLES_RESPONSE.data.filter((r) => r.roleName !== 'Admin'),
}

// ─────────────────────────────────────────────────────────────────────────────
// Create Role
// ─────────────────────────────────────────────────────────────────────────────
export const CREATE_ROLE_RESPONSE = {
  statusCode: 201,
  message: 'Role created successfully with page access',
  data: {
    roleId: 4,
    roleName: 'New Role',
    roleDescription: null,
    pageCount: 2,
    assignedPages: [
      { pageId: 1, pageName: 'Dashboard', pageUrl: '/dashboard' },
      { pageId: 2, pageName: 'Transactions', pageUrl: '/reports/transactions' },
    ],
    createdAt: '2024-06-01T00:00:00Z',
  },
}

// ─────────────────────────────────────────────────────────────────────────────
// Transactions
// ─────────────────────────────────────────────────────────────────────────────
const buildTransaction = (i) => ({
  createdOn: new Date(Date.now() - i * 3600_000 * 3).toISOString(),
  customerRefNumber: `CRN${String(100000 + i).padStart(6, '0')}`,
  mobileNumber: `98${String(10000000 + i * 13).slice(-8)}`,
  payerAccNumber: `PAYER${String(200000 + i).padStart(8, '0')}`,
  payerIfsc: 'SBIN0001234',
  payerName: ['Ravi Kumar', 'Sunita Sharma', 'Arjun Mehta', 'Priya Nair', 'Amit Patel'][i % 5],
  payeeAccNumber: `PAYEE${String(300000 + i).padStart(8, '0')}`,
  payeeIfsc: 'HDFC0005678',
  payeeName: 'Selcom Merchants Pvt Ltd',
  amount: parseFloat((Math.random() * 50000 + 100).toFixed(2)),
  responseMessage: i % 7 === 0 ? 'Failed' : 'Success',
  requestType: ['DEBIT', 'CREDIT', 'REVERSAL'][i % 3],
  responseCode: i % 7 === 0 ? 'U16' : '00',
  reversalStatus: i % 3 === 2 ? 'Reversed' : 'N/A',
  transactionId: `TXN${String(900000 + i).padStart(10, '0')}`,
  originalTransactionId: i % 3 === 2 ? `TXN${String(800000 + i).padStart(10, '0')}` : null,
})

const ALL_TRANSACTIONS = Array.from({ length: 28 }, (_, i) => buildTransaction(i))

export const getTransactionsResponse = (pageNumber = 1, pageSize = 10) => {
  const start = (pageNumber - 1) * pageSize
  const sliced = ALL_TRANSACTIONS.slice(start, start + pageSize)
  return {
    statusCode: 200,
    message: 'Transactions retrieved successfully',
    data: {
      transactions: sliced,
      pagination: {
        pageNumber,
        pageSize,
        totalRecords: ALL_TRANSACTIONS.length,
        totalPages: Math.ceil(ALL_TRANSACTIONS.length / pageSize),
      },
    },
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// TLF Reports
// ─────────────────────────────────────────────────────────────────────────────
const buildTLFItem = (i) => ({
  transactionId: `TLF${String(700000 + i).padStart(10, '0')}`,
  requestType: i % 2 === 0 ? 'DEBIT' : 'CREDIT',
  timestamp: new Date(Date.now() - i * 3600_000 * 5).toISOString(),
  responseCode: i % 9 === 0 ? 'U16' : '00',
  payerAccountNumber: `PAYER${String(200000 + i).padStart(8, '0')}`,
  payeeAccountNumber: `PAYEE${String(300000 + i).padStart(8, '0')}`,
  originalTransactionId: i % 4 === 0 ? `TLF${String(600000 + i).padStart(10, '0')}` : null,
  customerReferenceNumber: `CRN${String(500000 + i).padStart(6, '0')}`,
  amount: parseFloat((Math.random() * 30000 + 500).toFixed(2)),
  payerVpa: `payer${i}@upi`,
  payeeVpa: `selcom.merchant@upi`,
  transactionSubType: i % 3 === 0 ? 'P2P' : 'P2M',
})

const ALL_TLF = Array.from({ length: 18 }, (_, i) => buildTLFItem(i))

export const getTLFResponse = (pageNumber = 1, pageSize = 10) => {
  const start = (pageNumber - 1) * pageSize
  const sliced = ALL_TLF.slice(start, start + pageSize)
  return {
    statusCode: 200,
    message: 'TLF reports retrieved successfully',
    data: {
      transactions: sliced,
      pagination: {
        pageNumber,
        pageSize,
        totalRecords: ALL_TLF.length,
        totalPages: Math.ceil(ALL_TLF.length / pageSize),
      },
    },
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Audit Logs
// ─────────────────────────────────────────────────────────────────────────────
const buildAuditItem = (i) => ({
  auditId: 1000 + i,
  userId: (i % 4) + 1,
  username: ['admin', 'john.doe', 'ravi.kumar', 'priya.m'][i % 4],
  roleName: ['Admin', 'Report Viewer', 'Operator', 'Operator'][i % 4],
  controllerName: ['UsersController', 'TransactionReportController', 'RoleController', 'PageController', 'AuditController'][i % 5],
  actionName: ['GetUsers', 'GetAllTransactions', 'GetAllRoles', 'GetAllPages', 'GetAuditLogs'][i % 5],
  method: i % 3 === 0 ? 'POST' : 'GET',
  url: ['/api/v1/users/getall', '/api/v1/transaction-reports/all', '/api/v1/roles/all', '/api/v1/pages/all', '/api/v1/audit/logs'][i % 5],
  ipAddress: `192.168.1.${10 + (i % 50)}`,
  responseStatusCode: i % 11 === 0 ? 400 : 200,
  executionTimeMs: Math.floor(Math.random() * 300 + 10),
  actionTimestamp: new Date(Date.now() - i * 3600_000 * 2).toISOString(),
})

const ALL_AUDIT = Array.from({ length: 35 }, (_, i) => buildAuditItem(i))

export const getAuditResponse = (pageNumber = 1, pageSize = 15) => {
  const start = (pageNumber - 1) * pageSize
  const sliced = ALL_AUDIT.slice(start, start + pageSize)
  return {
    statusCode: 200,
    message: 'Audit logs retrieved successfully',
    data: {
      auditLogs: sliced,
      pagination: {
        pageNumber,
        pageSize,
        totalRecords: ALL_AUDIT.length,
        totalPages: Math.ceil(ALL_AUDIT.length / pageSize),
      },
    },
  }
}
