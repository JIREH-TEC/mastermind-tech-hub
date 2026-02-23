'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Expand, ExternalLink } from 'lucide-react'

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const images = [
    {
      id: 1,
      src: '/Group 14.png',
      alt: 'Masterminds Tech Hub',
      category: 'Brand',
    },
    {
      id: 2,
      src: '/Group 9.png',
      alt: 'Training Programs',
      category: 'Training',
    },
    {
      id: 3,
      src: '/Group 5 (2).png',
      alt: 'Student Activities',
      category: 'Campus Life',
    },
    {
      id: 4,
      src: '/Group.3.facilities.png',
      alt: 'Facilities',
      category: 'Facilities',
    },
    {
      id: 5,
      src: '/Group 12.png',
      alt: 'Hands-on Training',
      category: 'Training',
    },
    {
      id: 6,
      src: '/Group 8.png',
      alt: 'Tech Excellence',
      category: 'Training',
    },
  ]

  const handleClose = () => setSelectedImage(null)

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">
              <span className="text-cyan-300">Gallery</span>
            </h1>
            <p className="text-xl text-slate-200">
              Explore our campus life, events, and achievements at Masterminds Tech Hub
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image) => (
              <Card
                key={image.id}
                className="border-2 overflow-hidden hover:border-cyan-500/50 transition-all hover:shadow-xl cursor-pointer group"
                onClick={() => setSelectedImage(image.src)}
              >
                <CardContent className="p-0">
                  <div className="relative group-hover:scale-105 transition-transform duration-300">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-64 object-cover rounded-lg group-hover:shadow-xl"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                      <p className="text-white text-sm font-semibold">{image.category}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={handleClose}
        >
          <div className="relative max-w-4xl max-h-[90vh]">
            <button
              className="absolute -top-2 -right-2 text-white hover:text-cyan-300 transition-colors z-10"
              onClick={handleClose}
            >
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6L6 6a2 2 0 012 0 6 12 0M18 6a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 3a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 12a2 2 0 0012 0m-2a2 2M3 12a2 2/0" />
              </svg>
            </button>

            <img
              src={selectedImage}
              alt="Gallery Image"
              className="w-full h-auto max-h-[85vh] object-contain rounded-lg"
            />

            <div className="absolute bottom-4 left-1/2">
              <Button
                onClick={handleClose}
                className="bg-white text-slate-900 hover:bg-slate-100"
                size="lg"
              >
                <Expand className="mr-2 h-5 w-5" />
                Close
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Empty State Message */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Card className="border-2 border-dashed bg-muted/30">
            <CardContent className="p-12">
              <p className="text-slate-200 mb-4">
                More images will be added soon. Check back for updates!
              </p>
              <Button className="bg-cyan-500 hover:bg-cyan-400 text-white">
                <ExternalLink className="mr-2 h-5 w-5" />
                View Our Courses
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
