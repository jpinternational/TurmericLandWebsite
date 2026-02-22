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

type GalleryImage = {
  id: string
  image_url: string
  title: string
  display_order: number
}

export function GalleryTable() {
  const [galleryImages, setGalleryImages] = React.useState<GalleryImage[]>([])
  const [loading, setLoading] = React.useState(true)

  // State for Add Gallery Image dialog
  const [addDialogOpen, setAddDialogOpen] = React.useState(false)
  const [addTitle, setAddTitle] = React.useState('')
  const [addImageUrl, setAddImageUrl] = React.useState('')
  const [addImageUploading, setAddImageUploading] = React.useState(false)
  const [addImageError, setAddImageError] = React.useState('')

  // State for Edit Gallery Image dialog
  const [editDialogOpen, setEditDialogOpen] = React.useState(false)
  const [editImageId, setEditImageId] = React.useState<string | null>(null)
  const [editTitle, setEditTitle] = React.useState('')
  const [editImageUrl, setEditImageUrl] = React.useState('')
  const [editOldImageUrl, setEditOldImageUrl] = React.useState('')
  const [editImageUploading, setEditImageUploading] = React.useState(false)
  const [editImageError, setEditImageError] = React.useState('')

  const fetchGalleryImages = async () => {
    setLoading(true)
    const { data, error } = await supabase.from('gallery_images').select('*').order('display_order', { ascending: true })
    if (error) console.error(error)
    else setGalleryImages(data ?? [])
    setLoading(false)
  }

  React.useEffect(() => {
    fetchGalleryImages()
  }, [])

  // Extract file path from Supabase storage URL
  const extractFilePath = (url: string): string | null => {
    try {
      const urlObj = new URL(url)
      const pathParts = urlObj.pathname.split('/')
      const bucketIndex = pathParts.findIndex(part => part === 'gallery')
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
      .from('gallery')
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
        .from('gallery')
        .upload(fileName, file, { cacheControl: '3600', upsert: false })

      if (error) {
        console.error('Upload error:', error.message)
        setError(`Upload failed: ${error.message}`)
        setUploading(false)
        return
      }

      const { data: publicURLData } = supabase.storage
        .from('gallery')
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

  const columns: ColumnDef<GalleryImage>[] = [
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
            className="w-20 h-20 object-cover rounded"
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
      accessorKey: 'display_order',
      header: 'Order',
      cell: ({ row }) => row.getValue('display_order') ?? 0,
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => {
        const image = row.original
        return (
          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={() => {
                setEditImageId(image.id)
                setEditTitle(image.title ?? '')
                setEditImageUrl(image.image_url ?? '')
                setEditOldImageUrl(image.image_url ?? '')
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
                if (confirm(`Delete ${image.title ?? 'this image'}?`)) {
                  // Delete associated image from storage
                  if (image.image_url) {
                    await deleteImageFromStorage(image.image_url)
                  }
                  // Delete image from database
                  const { error } = await supabase.from('gallery_images').delete().eq('id', image.id)
                  if (error) {
                    console.error(error)
                    alert(`Failed to delete image: ${error.message}`)
                  } else {
                    fetchGalleryImages()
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
    data: galleryImages,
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
          {/* Add Gallery Image Dialog */}
          <Dialog open={addDialogOpen} onOpenChange={(open) => {
            setAddDialogOpen(open)
          }}>
            <DialogTrigger asChild>
              <Button 
                className="bg-green-600 text-white mb-4"
                onClick={() => setAddDialogOpen(true)}
              >
                Add Gallery Image
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Add Gallery Image</DialogTitle>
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
                  // Get max display_order and add 1
                  const maxOrder = galleryImages.length > 0 
                    ? Math.max(...galleryImages.map(img => img.display_order || 0))
                    : 0
                  
                  const insertData = {
                    title: addTitle.trim() || '',
                    image_url: addImageUrl || '',
                    display_order: maxOrder + 1,
                  }
                  const { error } = await supabase.from('gallery_images').insert([insertData])
                  if (error) {
                    console.error(error)
                    alert(`Failed to add image: ${error.message}`)
                    // If insert fails, delete the uploaded image
                    if (addImageUrl) {
                      await deleteImageFromStorage(addImageUrl)
                    }
                  } else {
                    fetchGalleryImages()
                    setAddTitle('')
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
                      className="w-48 h-48 object-cover rounded"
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
                  Add Image
                </Button>
              </form>
            </DialogContent>
          </Dialog>

          {/* Gallery Images Table */}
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

          {/* Edit Gallery Image Dialog - Outside table to prevent re-rendering */}
          <Dialog 
            open={editDialogOpen} 
            onOpenChange={(open) => {
              if (!open) {
                setEditDialogOpen(false)
                setEditImageId(null)
              }
            }}
          >
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Edit Gallery Image</DialogTitle>
              </DialogHeader>
              <form
                className="grid gap-4 mt-2"
                onSubmit={async (e) => {
                  e.preventDefault()
                  if (!editImageId) return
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
                    image_url: editImageUrl || '',
                  }
                  const { error } = await supabase
                    .from('gallery_images')
                    .update(updateData)
                    .eq('id', editImageId)
                  if (error) {
                    console.error(error)
                    alert(`Failed to update image: ${error.message}`)
                  } else {
                    // Delete old image if it was removed or replaced
                    if (editOldImageUrl && (!editImageUrl || editOldImageUrl !== editImageUrl)) {
                      await deleteImageFromStorage(editOldImageUrl)
                    }
                    fetchGalleryImages()
                    setEditDialogOpen(false)
                    setEditImageId(null)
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
                      className="w-48 h-48 object-cover rounded"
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
                  Update Image
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </>
      )}
    </div>
  )
}

