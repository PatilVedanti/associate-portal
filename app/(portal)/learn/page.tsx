"use client"

import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { useRef, useState } from "react"

export default function LearnPage() {
  const recommendedRef = useRef<HTMLDivElement>(null)
  const learnSkillsRef = useRef<HTMLDivElement>(null)
  const backpackRef = useRef<HTMLDivElement>(null)
  const [selectedCourse, setSelectedCourse] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const scrollSlider = (ref: React.RefObject<HTMLDivElement>, direction: 'left' | 'right') => {
    if (ref.current) {
      const scrollAmount = 400
      ref.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  const openCourseModal = (course: any) => {
    setSelectedCourse(course)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedCourse(null)
  }

  const recommendedCourses = [
    { id: 1, title: "Web Development", image: "/course-web-dev.jpg", color: "from-blue-500 to-purple-600" },
    { id: 2, title: "Data Science", image: "/course-data-science.jpg", color: "from-green-500 to-blue-600" },
    { id: 3, title: "Mobile Development", image: "/course-mobile.jpg", color: "from-orange-500 to-red-600" },
    { id: 4, title: "UI/UX Design", image: "/course-design.jpg", color: "from-pink-500 to-purple-600" },
    { id: 5, title: "Digital Marketing", image: "/course-marketing.jpg", color: "from-teal-500 to-green-600" },
  ]

  const learnSkills = Array.from({ length: 9 }, (_, i) => ({
    id: i + 1,
    title: `Web Development ${i + 1}`,
    description: "Master modern web development technologies and frameworks",
    image: "/images/associate-product.png",
    lessons: 24,
    duration: "8 hours",
    fullDescription: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."
  }))

  const mySkills = Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    title: `My Skill ${i + 1}`,
    progress: Math.floor(Math.random() * 100),
    image: "/images/associate-product.png",
    completedLessons: Math.floor(Math.random() * 24),
    totalLessons: 24,
    fullDescription: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged."
  }))

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Learn</h1>
        <p className="text-sm text-muted-foreground">Courses and resources to enhance your skills.</p>
      </div>

      {/* Recommended Section */}
      <Card className="rounded-3xl bg-muted/40 border-0">
        <CardContent className="p-6">
          <div className="text-center font-semibold text-lg mb-6">Recommended Courses</div>
          
          {/* Course Cover Slider */}
          <div className="relative">
            <div 
              ref={recommendedRef}
              className="flex overflow-x-auto scrollbar-hide space-x-4 pb-4 snap-x snap-mandatory"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {recommendedCourses.map((course) => (
                <div key={course.id} className="flex-shrink-0 w-full md:w-2/3 lg:w-1/2 snap-center">
                  <Card className="overflow-hidden h-48 md:h-64 border-0 shadow-lg">
                    <div className={`w-full h-full bg-gradient-to-br ${course.color} flex items-center justify-center p-6`}>
                      <div className="text-center text-white">
                        <h3 className="font-bold text-xl mb-2">{course.title}</h3>
                        <p className="text-white/80 mb-4">Start your journey today</p>
                        <Button className="bg-white text-gray-900 hover:bg-white/90">
                          Explore Course
                        </Button>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
            
            {/* Navigation Buttons */}
            <Button
              variant="outline"
              size="icon"
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm border-0 shadow-lg"
              onClick={() => scrollSlider(recommendedRef, 'left')}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm border-0 shadow-lg"
              onClick={() => scrollSlider(recommendedRef, 'right')}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Learn New Skills Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">Learn New Skills</h2>
          <Link href="/skills" className="text-sm text-primary hover:underline">
            View All
          </Link>
        </div>

        <div className="relative">
          <div 
            ref={learnSkillsRef}
            className="flex overflow-x-auto scrollbar-hide space-x-4 pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {learnSkills.map((skill) => (
              <div key={skill.id} className="flex-shrink-0 w-80 md:w-96">
                <Card className="overflow-hidden border-0 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <Image
                    src={skill.image}
                    alt={skill.title}
                    width={400}
                    height={200}
                    className="w-full h-48 object-cover"
                  />
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <h3 className="font-semibold text-lg">{skill.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{skill.description}</p>
                      
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{skill.lessons} lessons</span>
                        <span>{skill.duration}</span>
                      </div>
                      
                      <div className="flex gap-2 mt-3">
                        <Button size="sm" className="bg-primary text-primary-foreground flex-1">
                          Enroll Now
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="whitespace-nowrap"
                          onClick={() => openCourseModal(skill)}
                        >
                          Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm border-0 shadow-lg"
            onClick={() => scrollSlider(learnSkillsRef, 'left')}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm border-0 shadow-lg"
            onClick={() => scrollSlider(learnSkillsRef, 'right')}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* My Skills Backpack Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">My Skills Backpack</h2>
          <Link href="/backpack" className="text-sm text-primary hover:underline">
            View All
          </Link>
        </div>

        <div className="relative">
          <div 
            ref={backpackRef}
            className="flex overflow-x-auto scrollbar-hide space-x-4 pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {mySkills.map((skill) => (
              <div key={skill.id} className="flex-shrink-0 w-80 md:w-96">
                <Card className="overflow-hidden border-0 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <Image
                    src={skill.image}
                    alt={skill.title}
                    width={400}
                    height={200}
                    className="w-full h-48 object-cover"
                  />
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <h3 className="font-semibold text-lg">{skill.title}</h3>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium">{skill.progress}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full transition-all duration-300"
                            style={{ width: `${skill.progress}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{skill.completedLessons} of {skill.totalLessons} lessons completed</span>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 mt-2">
                        <Button size="sm" className="bg-primary text-primary-foreground flex-1">
                          Continue Learning
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => openCourseModal(skill)}
                        >
                          Review
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm border-0 shadow-lg"
            onClick={() => scrollSlider(backpackRef, 'left')}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm border-0 shadow-lg"
            onClick={() => scrollSlider(backpackRef, 'right')}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Course Details Modal */}
      {isModalOpen && selectedCourse && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="relative">
              <Image
                src={selectedCourse.image}
                alt={selectedCourse.title}
                width={800}
                height={400}
                className="w-full h-48 object-cover rounded-t-2xl"
              />
              <Button
                variant="outline"
                size="icon"
                className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm border-0 rounded-full"
                onClick={closeModal}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4">{selectedCourse.title}</h2>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {selectedCourse.fullDescription}
              </p>

              <div className="border-t border-gray-200 pt-6">
                <Link href={`/learn/${selectedCourse.id}`} className="block">
                  <Button 
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3 text-lg font-semibold"
                    onClick={closeModal}
                  >
                    Start Learning
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}