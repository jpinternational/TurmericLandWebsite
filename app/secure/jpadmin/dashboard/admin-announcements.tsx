import * as React from "react"
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { supabase } from "@/lib/supabaseClient"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

type Announcement = {
  id: string
  content: string
  from_date: string
  to_date: string
  display_duration_minutes: number
  is_closable: boolean
  is_active: boolean
}

export function AnnouncementsTable() {
  const [announcements, setAnnouncements] = React.useState<Announcement[]>([])
  const [loading, setLoading] = React.useState(true)

  // State for Add Announcement dialog
  const [addDialogOpen, setAddDialogOpen] = React.useState(false)
  const [addContent, setAddContent] = React.useState('')
  const [addFromDate, setAddFromDate] = React.useState('')
  const [addToDate, setAddToDate] = React.useState('')
  const [addDisplayDuration, setAddDisplayDuration] = React.useState(5)
  const [addIsClosable, setAddIsClosable] = React.useState(true)
  const [addIsActive, setAddIsActive] = React.useState(true)

  // State for Edit Announcement dialog
  const [editDialogOpen, setEditDialogOpen] = React.useState(false)
  const [editAnnouncementId, setEditAnnouncementId] = React.useState<string | null>(null)
  const [editContent, setEditContent] = React.useState('')
  const [editFromDate, setEditFromDate] = React.useState('')
  const [editToDate, setEditToDate] = React.useState('')
  const [editDisplayDuration, setEditDisplayDuration] = React.useState(5)
  const [editIsClosable, setEditIsClosable] = React.useState(true)
  const [editIsActive, setEditIsActive] = React.useState(true)

  const fetchAnnouncements = async () => {
    setLoading(true)
    const { data, error } = await supabase.from('announcements').select('*').order('created_at', { ascending: false })
    if (error) console.error(error)
    else setAnnouncements(data ?? [])
    setLoading(false)
  }

  React.useEffect(() => {
    fetchAnnouncements()
  }, [])

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
  }

  const columns: ColumnDef<Announcement>[] = [
    {
      accessorKey: 'content',
      header: 'Content',
      cell: ({ row }) => {
        const content = row.getValue('content') as string | undefined
        if (!content) return ''
        return content.length > 50 ? content.slice(0, 50) + '...' : content
      },
    },
    {
      accessorKey: 'from_date',
      header: 'From Date',
      cell: ({ row }) => formatDate(row.getValue('from_date') as string),
    },
    {
      accessorKey: 'to_date',
      header: 'To Date',
      cell: ({ row }) => formatDate(row.getValue('to_date') as string),
    },
    {
      accessorKey: 'display_duration_minutes',
      header: 'Display Duration',
      cell: ({ row }) => {
        const duration = row.getValue('display_duration_minutes') as number | undefined
        return duration ? `${duration} mins` : 'N/A'
      },
    },
    {
      accessorKey: 'is_closable',
      header: 'Closable',
      cell: ({ row }) => {
        const closable = row.getValue('is_closable') as boolean
        return closable ? 'Yes' : 'No'
      },
    },
    {
      accessorKey: 'is_active',
      header: 'Active',
      cell: ({ row }) => {
        const active = row.getValue('is_active') as boolean
        return (
          <span className={active ? 'text-green-600 font-semibold' : 'text-gray-400'}>
            {active ? 'Active' : 'Inactive'}
          </span>
        )
      },
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => {
        const announcement = row.original
        return (
          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={() => {
                setEditAnnouncementId(announcement.id)
                setEditContent(announcement.content ?? '')
                setEditFromDate(announcement.from_date ? announcement.from_date.split('T')[0] : '')
                setEditToDate(announcement.to_date ? announcement.to_date.split('T')[0] : '')
                setEditDisplayDuration(announcement.display_duration_minutes ?? 5)
                setEditIsClosable(announcement.is_closable ?? true)
                setEditIsActive(announcement.is_active ?? true)
                setEditDialogOpen(true)
              }}
            >
              Edit
            </Button>
            <Button
              size="sm"
              variant="destructive"
              onClick={async () => {
                if (confirm(`Delete this announcement?`)) {
                  const { error } = await supabase.from('announcements').delete().eq('id', announcement.id)
                  if (error) {
                    console.error(error)
                    alert(`Failed to delete announcement: ${error.message}`)
                  } else {
                    fetchAnnouncements()
                  }
                }
              }}
            >
              Delete
            </Button>
          </div>
        )
      },
    },
  ]

  const table = useReactTable({
    data: announcements,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })

  return (
    <div className="p-2">
      {loading ? (
        <div>Loading...</div>
      ) : (
        <>
          {/* Add Announcement Dialog */}
          <Dialog open={addDialogOpen} onOpenChange={(open) => {
            setAddDialogOpen(open)
          }}>
            <DialogTrigger asChild>
              <Button 
                className="bg-green-600 text-white mb-4"
                onClick={() => setAddDialogOpen(true)}
              >
                Add Announcement
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add Announcement</DialogTitle>
              </DialogHeader>
              <form
                className="grid gap-4 mt-2"
                onSubmit={async (e) => {
                  e.preventDefault()
                  const insertData = {
                    content: addContent.trim() || '',
                    from_date: addFromDate || null,
                    to_date: addToDate || null,
                    display_duration_minutes: addDisplayDuration || 5,
                    is_closable: addIsClosable,
                    is_active: addIsActive,
                  }
                  const { error } = await supabase.from('announcements').insert([insertData])
                  if (error) {
                    console.error(error)
                    alert(`Failed to add announcement: ${error.message}`)
                  } else {
                    fetchAnnouncements()
                    setAddContent('')
                    setAddFromDate('')
                    setAddToDate('')
                    setAddDisplayDuration(5)
                    setAddIsClosable(true)
                    setAddIsActive(true)
                    setAddDialogOpen(false)
                  }
                }}
              >
                <textarea
                  placeholder="Announcement Content"
                  value={addContent}
                  onChange={(e) => setAddContent(e.target.value)}
                  className="border rounded px-3 py-2 w-full resize-none"
                  required
                  rows={4}
                />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">From Date</label>
                    <input
                      type="date"
                      value={addFromDate}
                      onChange={(e) => setAddFromDate(e.target.value)}
                      className="border rounded px-3 py-2 w-full"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">To Date</label>
                    <input
                      type="date"
                      value={addToDate}
                      onChange={(e) => setAddToDate(e.target.value)}
                      className="border rounded px-3 py-2 w-full"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Display Duration (minutes)</label>
                  <input
                    type="number"
                    value={addDisplayDuration}
                    onChange={(e) => setAddDisplayDuration(parseInt(e.target.value) || 5)}
                    className="border rounded px-3 py-2 w-full"
                    min={1}
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">How long to display the announcement on page load</p>
                </div>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={addIsClosable}
                      onChange={(e) => setAddIsClosable(e.target.checked)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">User can close</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={addIsActive}
                      onChange={(e) => setAddIsActive(e.target.checked)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">Active</span>
                  </label>
                </div>
                <Button type="submit" className="bg-black text-white">
                  Add Announcement
                </Button>
              </form>
            </DialogContent>
          </Dialog>

          {/* Announcements Table */}
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Edit Announcement Dialog - Outside table to prevent re-rendering */}
          <Dialog 
            open={editDialogOpen} 
            onOpenChange={(open) => {
              if (!open) {
                setEditDialogOpen(false)
                setEditAnnouncementId(null)
              }
            }}
          >
            <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Edit Announcement</DialogTitle>
              </DialogHeader>
              <form
                className="grid gap-4 mt-2"
                onSubmit={async (e) => {
                  e.preventDefault()
                  if (!editAnnouncementId) return
                  const updateData = {
                    content: editContent.trim() || '',
                    from_date: editFromDate || null,
                    to_date: editToDate || null,
                    display_duration_minutes: editDisplayDuration || 5,
                    is_closable: editIsClosable,
                    is_active: editIsActive,
                  }
                  const { error } = await supabase
                    .from('announcements')
                    .update(updateData)
                    .eq('id', editAnnouncementId)
                  if (error) {
                    console.error(error)
                    alert(`Failed to update announcement: ${error.message}`)
                  } else {
                    fetchAnnouncements()
                    setEditDialogOpen(false)
                    setEditAnnouncementId(null)
                  }
                }}
              >
                <textarea
                  placeholder="Announcement Content"
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  className="border rounded px-3 py-2 w-full resize-none"
                  required
                  rows={4}
                />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">From Date</label>
                    <input
                      type="date"
                      value={editFromDate}
                      onChange={(e) => setEditFromDate(e.target.value)}
                      className="border rounded px-3 py-2 w-full"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">To Date</label>
                    <input
                      type="date"
                      value={editToDate}
                      onChange={(e) => setEditToDate(e.target.value)}
                      className="border rounded px-3 py-2 w-full"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Display Duration (minutes)</label>
                  <input
                    type="number"
                    value={editDisplayDuration}
                    onChange={(e) => setEditDisplayDuration(parseInt(e.target.value) || 5)}
                    className="border rounded px-3 py-2 w-full"
                    min={1}
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">How long to display the announcement on page load</p>
                </div>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={editIsClosable}
                      onChange={(e) => setEditIsClosable(e.target.checked)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">User can close</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={editIsActive}
                      onChange={(e) => setEditIsActive(e.target.checked)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">Active</span>
                  </label>
                </div>
                <Button type="submit" className="bg-black text-white">
                  Update Announcement
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </>
      )}
    </div>
  )
}

