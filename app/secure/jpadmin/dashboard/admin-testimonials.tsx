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

type Testimonial = {
  id: string
  name: string
  review_text: string
  profile_image_url: string
  rating: number
}

export function TestimonialsTable() {
  const [testimonials, setTestimonials] = React.useState<Testimonial[]>([])
  const [loading, setLoading] = React.useState(true)

  // State for Add Testimonial dialog
  const [addDialogOpen, setAddDialogOpen] = React.useState(false)
  const [addName, setAddName] = React.useState('')
  const [addReviewText, setAddReviewText] = React.useState('')
  const [addProfileImageUrl, setAddProfileImageUrl] = React.useState('')
  const [addRating, setAddRating] = React.useState<number>(5)
  const [addImageUploading, setAddImageUploading] = React.useState(false)
  const [addImageError, setAddImageError] = React.useState('')

  // State for Edit Testimonial dialog
  const [editDialogOpen, setEditDialogOpen] = React.useState(false)
  const [editTestimonialId, setEditTestimonialId] = React.useState<string | null>(null)
  const [editName, setEditName] = React.useState('')
  const [editReviewText, setEditReviewText] = React.useState('')
  const [editProfileImageUrl, setEditProfileImageUrl] = React.useState('')
  const [editRating, setEditRating] = React.useState<number>(5)
  const [editOldImageUrl, setEditOldImageUrl] = React.useState('')
  const [editImageUploading, setEditImageUploading] = React.useState(false)
  const [editImageError, setEditImageError] = React.useState('')

  const fetchTestimonials = async () => {
    setLoading(true)
    const { data, error } = await supabase.from('testimonials').select('*').order('created_at', { ascending: false })
    if (error) console.error(error)
    else setTestimonials(data ?? [])
    setLoading(false)
  }

  React.useEffect(() => {
    fetchTestimonials()
  }, [])

  // Extract file path from Supabase storage URL
  const extractFilePath = (url: string): string | null => {
    try {
      const urlObj = new URL(url)
      const pathParts = urlObj.pathname.split('/')
      const bucketIndex = pathParts.findIndex(part => part === 'testimonials')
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
      .from('testimonials')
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
        .from('testimonials')
        .upload(fileName, file, { cacheControl: '3600', upsert: false })

      if (error) {
        console.error('Upload error:', error.message)
        setError(`Upload failed: ${error.message}`)
        setUploading(false)
        return
      }

      const { data: publicURLData } = supabase.storage
        .from('testimonials')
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

  const columns: ColumnDef<Testimonial>[] = [
    {
      accessorKey: 'profile_image_url',
      header: 'Profile Image',
      cell: ({ row }) => {
        const imageUrl = row.getValue('profile_image_url') as string | undefined
        const src = imageUrl || 'https://via.placeholder.com/60'
        const alt = row.original.name ?? ''
        return (
          <img
            src={src}
            alt={alt}
            className="w-12 h-12 rounded-full object-cover"
            onError={(e) => {
              ;(e.target as HTMLImageElement).src = 'https://via.placeholder.com/60'
            }}
          />
        )
      },
    },
    {
      accessorKey: 'name',
      header: 'Name',
      cell: ({ row }) => row.getValue('name') ?? '',
    },
    {
      accessorKey: 'review_text',
      header: 'Review',
      cell: ({ row }) => {
        const review = row.getValue('review_text') as string | undefined
        if (!review) return ''
        return review.length > 50 ? review.slice(0, 50) + '...' : review
      },
    },
    {
      accessorKey: 'rating',
      header: 'Rating',
      cell: ({ row }) => {
        const rating = row.getValue('rating') as number | undefined
        return rating ? `${rating}/5` : 'N/A'
      },
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => {
        const testimonial = row.original
        return (
          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={() => {
                setEditTestimonialId(testimonial.id)
                setEditName(testimonial.name ?? '')
                setEditReviewText(testimonial.review_text ?? '')
                setEditProfileImageUrl(testimonial.profile_image_url ?? '')
                setEditRating(testimonial.rating ?? 5)
                setEditOldImageUrl(testimonial.profile_image_url ?? '')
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
                if (confirm(`Delete ${testimonial.name ?? ''}?`)) {
                  // Delete associated image from storage
                  if (testimonial.profile_image_url) {
                    await deleteImageFromStorage(testimonial.profile_image_url)
                  }
                  // Delete testimonial from database
                  const { error } = await supabase.from('testimonials').delete().eq('id', testimonial.id)
                  if (error) {
                    console.error(error)
                    alert(`Failed to delete testimonial: ${error.message}`)
                  } else {
                    fetchTestimonials()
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
    data: testimonials,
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
          {/* Add Testimonial Dialog */}
          <Dialog open={addDialogOpen} onOpenChange={(open) => {
            setAddDialogOpen(open)
          }}>
            <DialogTrigger asChild>
              <Button 
                className="bg-green-600 text-white mb-4"
                onClick={() => setAddDialogOpen(true)}
              >
                Add Testimonial
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Add Testimonial</DialogTitle>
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
                    name: addName.trim() || '',
                    review_text: addReviewText.trim() || '',
                    profile_image_url: addProfileImageUrl || '',
                    rating: addRating || 5,
                  }
                  const { error } = await supabase.from('testimonials').insert([insertData])
                  if (error) {
                    console.error(error)
                    alert(`Failed to add testimonial: ${error.message}`)
                    // If insert fails, delete the uploaded image
                    if (addProfileImageUrl) {
                      await deleteImageFromStorage(addProfileImageUrl)
                    }
                  } else {
                    fetchTestimonials()
                    setAddName('')
                    setAddReviewText('')
                    setAddProfileImageUrl('')
                    setAddRating(5)
                    setAddImageError('')
                    setAddDialogOpen(false)
                  }
                }}
              >
                <input
                  type="text"
                  placeholder="Name"
                  value={addName}
                  onChange={(e) => setAddName(e.target.value)}
                  className="border rounded px-3 py-2 w-full"
                  required
                />
                <textarea
                  placeholder="Review Text"
                  value={addReviewText}
                  onChange={(e) => setAddReviewText(e.target.value)}
                  className="border rounded px-3 py-2 w-full resize-none"
                  required
                  rows={4}
                />
                <input
                  type="number"
                  placeholder="Rating (1-5)"
                  value={addRating}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 5
                    setAddRating(Math.min(5, Math.max(1, val)))
                  }}
                  className="border rounded px-3 py-2 w-full"
                  min={1}
                  max={5}
                  required
                />
                <ImageUploadInput 
                  setImageUrl={setAddProfileImageUrl}
                  setUploading={setAddImageUploading}
                  setError={setAddImageError}
                  uploading={addImageUploading}
                  error={addImageError}
                  imageUrl={addProfileImageUrl}
                />
                {addProfileImageUrl && (
                  <div className="relative inline-block mt-2">
                    <img
                      src={addProfileImageUrl}
                      alt="Preview"
                      className="w-16 h-16 rounded-full object-cover"
                      onError={(e) => {
                        ;(e.target as HTMLImageElement).src = 'https://via.placeholder.com/60'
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
                          await deleteImageFromStorage(addProfileImageUrl)
                          setAddProfileImageUrl('')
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
                  Add Testimonial
                </Button>
              </form>
            </DialogContent>
          </Dialog>

          {/* Testimonials Table */}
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

          {/* Edit Testimonial Dialog - Outside table to prevent re-rendering */}
          <Dialog 
            open={editDialogOpen} 
            onOpenChange={(open) => {
              if (!open) {
                setEditDialogOpen(false)
                setEditTestimonialId(null)
              }
            }}
          >
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Edit Testimonial</DialogTitle>
              </DialogHeader>
              <form
                className="grid gap-4 mt-2"
                onSubmit={async (e) => {
                  e.preventDefault()
                  if (!editTestimonialId) return
                  if (editImageUploading) {
                    alert('Please wait for image upload to complete')
                    return
                  }
                  if (editImageError) {
                    alert('Please fix image upload error before submitting')
                    return
                  }
                  const updateData = {
                    name: editName.trim() || '',
                    review_text: editReviewText.trim() || '',
                    profile_image_url: editProfileImageUrl || '',
                    rating: editRating || 5,
                  }
                  const { error } = await supabase
                    .from('testimonials')
                    .update(updateData)
                    .eq('id', editTestimonialId)
                  if (error) {
                    console.error(error)
                    alert(`Failed to update testimonial: ${error.message}`)
                  } else {
                    // Delete old image if it was removed or replaced
                    if (editOldImageUrl && (!editProfileImageUrl || editOldImageUrl !== editProfileImageUrl)) {
                      await deleteImageFromStorage(editOldImageUrl)
                    }
                    fetchTestimonials()
                    setEditDialogOpen(false)
                    setEditTestimonialId(null)
                    setEditOldImageUrl('')
                  }
                }}
              >
                <input
                  type="text"
                  placeholder="Name"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="border rounded px-3 py-2 w-full"
                  required
                />
                <textarea
                  placeholder="Review Text"
                  value={editReviewText}
                  onChange={(e) => setEditReviewText(e.target.value)}
                  className="border rounded px-3 py-2 w-full resize-none"
                  required
                  rows={4}
                />
                <input
                  type="number"
                  placeholder="Rating (1-5)"
                  value={editRating}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 5
                    setEditRating(Math.min(5, Math.max(1, val)))
                  }}
                  className="border rounded px-3 py-2 w-full"
                  min={1}
                  max={5}
                  required
                />
                <ImageUploadInput 
                  setImageUrl={setEditProfileImageUrl}
                  setUploading={setEditImageUploading}
                  setError={setEditImageError}
                  uploading={editImageUploading}
                  error={editImageError}
                  imageUrl={editProfileImageUrl}
                  onRemove={() => {
                    // Mark old image for deletion when form is submitted
                    if (editProfileImageUrl) {
                      setEditOldImageUrl(editProfileImageUrl)
                    }
                  }}
                />
                {editProfileImageUrl && (
                  <div className="relative inline-block mt-2">
                    <img
                      src={editProfileImageUrl}
                      alt="Preview"
                      className="w-16 h-16 rounded-full object-cover"
                      onError={(e) => {
                        ;(e.target as HTMLImageElement).src = 'https://via.placeholder.com/60'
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
                          await deleteImageFromStorage(editProfileImageUrl)
                          setEditProfileImageUrl('')
                          setEditImageError('')
                          // Mark old image for deletion when form is submitted
                          if (editProfileImageUrl) {
                            setEditOldImageUrl(editProfileImageUrl)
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
                  Update Testimonial
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </>
      )}
    </div>
  )
}

