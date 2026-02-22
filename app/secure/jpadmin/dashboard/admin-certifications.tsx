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

type Certification = {
  id: string
  title: string
  description: string
  image_url: string
}

export function CertificationsTable() {
  const [certifications, setCertifications] = React.useState<Certification[]>([])
  const [loading, setLoading] = React.useState(true)

  // State for Add Certification dialog
  const [addDialogOpen, setAddDialogOpen] = React.useState(false)
  const [addTitle, setAddTitle] = React.useState('')
  const [addDescription, setAddDescription] = React.useState('')
  const [addImageUrl, setAddImageUrl] = React.useState('')
  const [addImageUploading, setAddImageUploading] = React.useState(false)
  const [addImageError, setAddImageError] = React.useState('')

  // State for Edit Certification dialog
  const [editDialogOpen, setEditDialogOpen] = React.useState(false)
  const [editCertificationId, setEditCertificationId] = React.useState<string | null>(null)
  const [editTitle, setEditTitle] = React.useState('')
  const [editDescription, setEditDescription] = React.useState('')
  const [editImageUrl, setEditImageUrl] = React.useState('')
  const [editOldImageUrl, setEditOldImageUrl] = React.useState('')
  const [editImageUploading, setEditImageUploading] = React.useState(false)
  const [editImageError, setEditImageError] = React.useState('')

  const fetchCertifications = async () => {
    setLoading(true)
    const { data, error } = await supabase.from('certifications').select('*').order('created_at', { ascending: false })
    if (error) console.error(error)
    else setCertifications(data ?? [])
    setLoading(false)
  }

  React.useEffect(() => {
    fetchCertifications()
  }, [])

  // Extract file path from Supabase storage URL
  const extractFilePath = (url: string): string | null => {
    try {
      const urlObj = new URL(url)
      const pathParts = urlObj.pathname.split('/')
      const bucketIndex = pathParts.findIndex(part => part === 'certifications')
      if (bucketIndex !== -1 && bucketIndex < pathParts.length - 1) {
        return pathParts.slice(bucketIndex + 1).join('/')
      }
      return null
    } catch {
      return null
    }
  }

  // Delete image from storage bucket
  const deleteImageFromStorage = async (imageUrl: string) => {
    if (!imageUrl) return
    
    const filePath = extractFilePath(imageUrl)
    if (!filePath) return

    const { error } = await supabase.storage
      .from('certifications')
      .remove([filePath])

    if (error) {
      console.error('Error deleting image:', error.message)
    }
  }

  const uploadImage = async (
    file: File,
    setImageUrl: React.Dispatch<React.SetStateAction<string>>,
    setUploading: React.Dispatch<React.SetStateAction<boolean>>,
    setError: React.Dispatch<React.SetStateAction<string>>
  ) => {
    if (!file) return

    setUploading(true)
    setError('')

    try {
      const fileName = `${Date.now()}_${file.name.replace(/\s+/g, '_')}`
      const { data, error } = await supabase.storage
        .from('certifications')
        .upload(fileName, file, { cacheControl: '3600', upsert: false })

      if (error) {
        console.error('Upload error:', error.message)
        setError(`Upload failed: ${error.message}`)
        setUploading(false)
        return
      }

      const { data: publicURLData } = supabase.storage
        .from('certifications')
        .getPublicUrl(fileName)

      if (publicURLData?.publicUrl) {
        setImageUrl(publicURLData.publicUrl)
        setError('')
      } else {
        setError('Failed to get public URL')
      }
    } catch (err: any) {
      console.error('Unexpected upload error:', err)
      setError(`Upload failed: ${err.message || 'Unknown error'}`)
    } finally {
      setUploading(false)
    }
  }

  const ImageUploadInput = ({
    setImageUrl,
    setUploading,
    setError,
    uploading,
    error,
    imageUrl,
    onRemove,
  }: {
    setImageUrl: React.Dispatch<React.SetStateAction<string>>
    setUploading: React.Dispatch<React.SetStateAction<boolean>>
    setError: React.Dispatch<React.SetStateAction<string>>
    uploading: boolean
    error: string
    imageUrl: string
    onRemove?: () => void
  }) => (
    <div>
      <input
        type="file"
        accept="image/*"
        onChange={async (e) => {
          const file = e.target.files?.[0]
          if (!file) return
          // If there's an existing image, delete it first
          if (imageUrl && onRemove) {
            await deleteImageFromStorage(imageUrl)
            onRemove()
          }
          await uploadImage(file, setImageUrl, setUploading, setError)
        }}
        className="border rounded px-3 py-2 w-full"
        disabled={uploading}
      />
      {uploading && <p className="text-sm text-blue-600 mt-1">Uploading...</p>}
      {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
    </div>
  )

  const columns: ColumnDef<Certification>[] = [
    {
      accessorKey: 'image_url',
      header: 'Image',
      cell: ({ row }) => {
        const imageUrl = row.getValue('image_url') as string | undefined
        const src = imageUrl || 'https://via.placeholder.com/150'
        const alt = row.original.title ?? ''
        return (
          <img
            src={src}
            alt={alt}
            className="w-16 h-16 object-cover rounded"
            onError={(e) => {
              ;(e.target as HTMLImageElement).src = 'https://via.placeholder.com/150'
            }}
          />
        )
      },
    },
    {
      accessorKey: 'title',
      header: 'Title',
      cell: ({ row }) => row.getValue('title') ?? '',
    },
    {
      accessorKey: 'description',
      header: 'Description',
      cell: ({ row }) => {
        const desc = row.getValue('description') as string | undefined
        if (!desc) return ''
        return desc.length > 50 ? desc.slice(0, 50) + '...' : desc
      },
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => {
        const certification = row.original
        return (
          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={() => {
                setEditCertificationId(certification.id)
                setEditTitle(certification.title ?? '')
                setEditDescription(certification.description ?? '')
                setEditImageUrl(certification.image_url ?? '')
                setEditOldImageUrl(certification.image_url ?? '')
                setEditImageError('')
                setEditDialogOpen(true)
              }}
            >
              Edit
            </Button>
            <Button
              size="sm"
              variant="destructive"
              onClick={async () => {
                if (confirm(`Delete ${certification.title ?? ''}?`)) {
                  // Delete associated image from storage
                  if (certification.image_url) {
                    await deleteImageFromStorage(certification.image_url)
                  }
                  // Delete certification from database
                  const { error } = await supabase.from('certifications').delete().eq('id', certification.id)
                  if (error) {
                    console.error(error)
                    alert(`Failed to delete certification: ${error.message}`)
                  } else {
                    fetchCertifications()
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
    data: certifications,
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
          {/* Add Certification Dialog */}
          <Dialog open={addDialogOpen} onOpenChange={(open) => {
            setAddDialogOpen(open)
          }}>
            <DialogTrigger asChild>
              <Button 
                className="bg-green-600 text-white mb-4"
                onClick={() => setAddDialogOpen(true)}
              >
                Add Certification
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Add Certification</DialogTitle>
              </DialogHeader>
              <form
                className="grid gap-4 mt-2"
                onSubmit={async (e) => {
                  e.preventDefault()
                  if (addImageUploading) {
                    alert('Please wait for image upload to complete')
                    return
                  }
                  if (addImageError) {
                    alert('Please fix image upload error before submitting')
                    return
                  }
                  const insertData = {
                    title: addTitle.trim() || '',
                    description: addDescription.trim() || '',
                    image_url: addImageUrl || '',
                  }
                  const { error } = await supabase.from('certifications').insert([insertData])
                  if (error) {
                    console.error(error)
                    alert(`Failed to add certification: ${error.message}`)
                    // If insert fails, delete the uploaded image
                    if (addImageUrl) {
                      await deleteImageFromStorage(addImageUrl)
                    }
                  } else {
                    fetchCertifications()
                    setAddTitle('')
                    setAddDescription('')
                    setAddImageUrl('')
                    setAddImageError('')
                    setAddDialogOpen(false)
                  }
                }}
              >
                <input
                  type="text"
                  placeholder="Title"
                  value={addTitle}
                  onChange={(e) => setAddTitle(e.target.value)}
                  className="border rounded px-3 py-2 w-full"
                  required
                />
                <textarea
                  placeholder="Description"
                  value={addDescription}
                  onChange={(e) => setAddDescription(e.target.value)}
                  className="border rounded px-3 py-2 w-full resize-none"
                  required
                  rows={4}
                />
                <ImageUploadInput 
                  setImageUrl={setAddImageUrl}
                  setUploading={setAddImageUploading}
                  setError={setAddImageError}
                  uploading={addImageUploading}
                  error={addImageError}
                  imageUrl={addImageUrl}
                />
                {addImageUrl && (
                  <div className="relative inline-block mt-2">
                    <img
                      src={addImageUrl}
                      alt="Preview"
                      className="w-24 h-24 object-cover rounded"
                      onError={(e) => {
                        ;(e.target as HTMLImageElement).src = 'https://via.placeholder.com/150'
                      }}
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={async (e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        if (confirm('Remove this image?')) {
                          await deleteImageFromStorage(addImageUrl)
                          setAddImageUrl('')
                          setAddImageError('')
                        }
                      }}
                      disabled={addImageUploading}
                      className="absolute top-0 right-0 -mt-2 -mr-2 h-6 w-6 p-0 rounded-full flex items-center justify-center"
                    >
                      ×
                    </Button>
                  </div>
                )}
                <Button type="submit" className="bg-black text-white">
                  Add Certification
                </Button>
              </form>
            </DialogContent>
          </Dialog>

          {/* Products Table */}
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

          {/* Edit Certification Dialog - Outside table to prevent re-rendering */}
          <Dialog 
            open={editDialogOpen} 
            onOpenChange={(open) => {
              if (!open) {
                setEditDialogOpen(false)
                setEditCertificationId(null)
              }
            }}
          >
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Edit Certification</DialogTitle>
              </DialogHeader>
              <form
                className="grid gap-4 mt-2"
                onSubmit={async (e) => {
                  e.preventDefault()
                  if (!editCertificationId) return
                  if (editImageUploading) {
                    alert('Please wait for image upload to complete')
                    return
                  }
                  if (editImageError) {
                    alert('Please fix image upload error before submitting')
                    return
                  }
                  const updateData = {
                    title: editTitle.trim() || '',
                    description: editDescription.trim() || '',
                    image_url: editImageUrl || '',
                  }
                  const { error } = await supabase
                    .from('certifications')
                    .update(updateData)
                    .eq('id', editCertificationId)
                  if (error) {
                    console.error(error)
                    alert(`Failed to update certification: ${error.message}`)
                  } else {
                    // Delete old image if it was removed or replaced
                    if (editOldImageUrl && (!editImageUrl || editOldImageUrl !== editImageUrl)) {
                      await deleteImageFromStorage(editOldImageUrl)
                    }
                    fetchCertifications()
                    setEditDialogOpen(false)
                    setEditCertificationId(null)
                    setEditOldImageUrl('')
                  }
                }}
              >
                <input
                  type="text"
                  placeholder="Title"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="border rounded px-3 py-2 w-full"
                  required
                />
                <textarea
                  placeholder="Description"
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="border rounded px-3 py-2 w-full resize-none"
                  required
                  rows={4}
                />
                <ImageUploadInput 
                  setImageUrl={setEditImageUrl}
                  setUploading={setEditImageUploading}
                  setError={setEditImageError}
                  uploading={editImageUploading}
                  error={editImageError}
                  imageUrl={editImageUrl}
                  onRemove={() => {
                    // Mark old image for deletion when form is submitted
                    if (editImageUrl) {
                      setEditOldImageUrl(editImageUrl)
                    }
                  }}
                />
                {editImageUrl && (
                  <div className="relative inline-block mt-2">
                    <img
                      src={editImageUrl}
                      alt="Preview"
                      className="w-24 h-24 object-cover rounded"
                      onError={(e) => {
                        ;(e.target as HTMLImageElement).src = 'https://via.placeholder.com/150'
                      }}
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={async (e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        if (confirm('Remove this image?')) {
                          await deleteImageFromStorage(editImageUrl)
                          setEditImageUrl('')
                          setEditImageError('')
                          // Mark old image for deletion when form is submitted
                          if (editImageUrl) {
                            setEditOldImageUrl(editImageUrl)
                          }
                        }
                      }}
                      disabled={editImageUploading}
                      className="absolute top-0 right-0 -mt-2 -mr-2 h-6 w-6 p-0 rounded-full flex items-center justify-center"
                    >
                      ×
                    </Button>
                  </div>
                )}
                <Button type="submit" className="bg-black text-white">
                  Update Certification
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </>
      )}
    </div>
  )
}

