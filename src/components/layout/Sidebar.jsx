import React, { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/utils/cn'
import {
  LayoutDashboard,
  FileText,
  Users,
  ShieldCheck,
  ClipboardList,
  ChevronDown,
  ChevronRight,
  BarChart2,
  Settings,
} from 'lucide-react'

// Static nav structure — groups are derived from pageUrl prefixes.
// Each item has a label and the pageUrl that must exist in permittedPages to show it.
const NAV_STRUCTURE = [
  {
    type: 'item',
    label: 'Dashboard',
    icon: LayoutDashboard,
    to: '/dashboard',
    pageUrl: '/dashboard',
  },
  {
    type: 'group',
    label: 'Reports',
    icon: BarChart2,
    children: [
      {
        label: 'Transactions',
        icon: FileText,
        to: '/reports/transactions',
        pageUrl: '/reports/transactions',
      },
      {
        label: 'TLF Reports',
        icon: ClipboardList,
        to: '/reports/tlf-reports',
        pageUrl: '/reports/tlf-reports',
      },
    ],
  },
  {
    type: 'group',
    label: 'Admin',
    icon: Settings,
    children: [
      {
        label: 'User Management',
        icon: Users,
        to: '/admin/users',
        pageUrl: '/admin/users',
      },
      {
        label: 'Role Management',
        icon: ShieldCheck,
        to: '/admin/roles',
        pageUrl: '/admin/roles',
      },
      {
        label: 'Audit',
        icon: ClipboardList,
        to: '/admin/audit',
        pageUrl: '/admin/audit',
      },
    ],
  },
]

function NavItem({ item, collapsed }) {
  return (
    <NavLink
      to={item.to}
      className={({ isActive }) =>
        cn(
          'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150',
          isActive
            ? 'bg-blue-600 text-white shadow-sm'
            : 'text-slate-600 hover:bg-blue-50 hover:text-blue-700'
        )
      }
    >
      <item.icon className="h-4 w-4 shrink-0" />
      {!collapsed && <span>{item.label}</span>}
    </NavLink>
  )
}

function NavGroup({ group, collapsed }) {
  const location = useLocation()
  const isChildActive = group.children.some((c) =>
    location.pathname.startsWith(c.to)
  )
  const [open, setOpen] = useState(isChildActive)

  return (
    <div>
      <button
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150',
          isChildActive
            ? 'bg-blue-50 text-blue-700'
            : 'text-slate-600 hover:bg-blue-50 hover:text-blue-700'
        )}
      >
        <group.icon className="h-4 w-4 shrink-0" />
        {!collapsed && (
          <>
            <span className="flex-1 text-left">{group.label}</span>
            {open ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </>
        )}
      </button>

      {open && !collapsed && (
        <div className="ml-4 mt-1 flex flex-col gap-0.5 border-l-2 border-blue-100 pl-3">
          {group.children.map((child) => (
            <NavLink
              key={child.to}
              to={child.to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all duration-150',
                  isActive
                    ? 'font-semibold text-blue-700'
                    : 'font-medium text-slate-500 hover:text-blue-700'
                )
              }
            >
              <child.icon className="h-3.5 w-3.5 shrink-0" />
              {child.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Sidebar({ collapsed, onToggle }) {
  const { permittedPages } = useAuth()

  // Build a Set of permitted pageUrls for O(1) lookup
  const permittedSet = new Set(permittedPages.map((p) => p.pageUrl))

  // Filter nav based on permissions
  const visibleNav = NAV_STRUCTURE.map((node) => {
    if (node.type === 'item') {
      return permittedSet.has(node.pageUrl) ? node : null
    }
    if (node.type === 'group') {
      const visibleChildren = node.children.filter((c) =>
        permittedSet.has(c.pageUrl)
      )
      return visibleChildren.length > 0
        ? { ...node, children: visibleChildren }
        : null
    }
    return null
  }).filter(Boolean)

  return (
    <aside
      className={cn(
        'flex h-screen flex-col border-r border-slate-200 bg-white transition-all duration-300',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center border-b border-slate-200 px-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-bold text-sm shrink-0">
            S
          </div>
          {!collapsed && (
            <span className="text-lg font-bold text-slate-800 tracking-tight">
              Selcom
            </span>
          )}
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <div className="flex flex-col gap-0.5">
          {visibleNav.map((node, i) =>
            node.type === 'item' ? (
              <NavItem key={i} item={node} collapsed={collapsed} />
            ) : (
              <NavGroup key={i} group={node} collapsed={collapsed} />
            )
          )}
        </div>
      </nav>

      {/* Collapse toggle */}
      <div className="border-t border-slate-200 p-3">
        <button
          onClick={onToggle}
          className="flex w-full items-center justify-center rounded-lg py-2 text-slate-400 transition hover:bg-slate-50 hover:text-slate-600"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4 rotate-90" />
          )}
        </button>
      </div>
    </aside>
  )
}
