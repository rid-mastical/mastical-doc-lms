"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Play,
  Clock,
  Users,
  Star,
  BookOpen,
  Award,
  Globe,
  CheckCircle,
  PlayCircle,
  GraduationCap
} from "lucide-react";
import { Course } from "@/lib/courses-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useEnrollment } from "@/lib/enrollment-context";

interface CourseDetailClientProps {
  course: Course;
}

export default function CourseDetailClient({ course }: CourseDetailClientProps) {
  const router = useRouter();
  const { isEnrolled, enrollInCourse } = useEnrollment();

  const enrolled = isEnrolled(course.id);

  const levelColors = {
    Beginner: "bg-secondary text-primary border-primary/30",
    Intermediate: "bg-secondary text-primary border-primary/30",
    Advanced: "bg-secondary text-primary border-primary/30",
  };

  const handleEnrollment = () => {
    if (!enrolled) {
      enrollInCourse(course.id, course.totalLectures);
    }
    // Navigate to learning interface
    router.push(`/courses/${course.id}/learn`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary via-background/20 to-background pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Course Header */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Left Column - Course Info */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <Badge className={`px-3 py-1 text-sm font-semibold border ${levelColors[course.level]}`}>
                  {course.level}
                </Badge>
                <Badge variant="outline" className="text-primary border-primary/30">
                  {course.category}
                </Badge>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-primary text-primary" />
                  <span className="font-bold text-primary">{course.rating}</span>
                  <span className="text-muted-foreground text-sm">({course.studentsEnrolled.toLocaleString()} students)</span>
                </div>
              </div>

              <h1 className="text-4xl font-bold text-primary mb-4 leading-tight">
                {course.title}
              </h1>

              <p className="text-xl text-muted-foreground mb-6 leading-relaxed">
                {course.description}
              </p>

              {/* Course Metadata */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="flex items-center gap-2 p-3 bg-card rounded-lg border border-border">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <div className="text-sm text-muted-foreground">Duration</div>
                    <div className="font-semibold text-foreground">{course.duration}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-card rounded-lg border border-border">
                  <BookOpen className="h-5 w-5 text-primary" />
                  <div>
                    <div className="text-sm text-muted-foreground">Lectures</div>
                    <div className="font-semibold text-foreground">{course.totalLectures}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-card rounded-lg border border-border">
                  <Globe className="h-5 w-5 text-primary" />
                  <div>
                    <div className="text-sm text-muted-foreground">Language</div>
                    <div className="font-semibold text-foreground">{course.language}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-card rounded-lg border border-border">
                  <Award className="h-5 w-5 text-primary" />
                  <div>
                    <div className="text-sm text-muted-foreground">Certificate</div>
                    <div className="font-semibold text-foreground">
                      {course.certificateAvailable ? "Yes" : "No"}
                    </div>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {course.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="text-muted-foreground">
                    #{tag.replace(/\s+/g, '')}
                  </Badge>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column - Enrollment Card */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="sticky top-24"
            >
              <Card className="border-2 border-border shadow-xl">
                <CardHeader className="pb-4">
                  {/* Intro Video */}
                  <div className="aspect-video bg-muted rounded-lg overflow-hidden mb-4 relative group cursor-pointer">
                    <iframe
                      src={course.introVideo}
                      title="Course Introduction"
                      className="w-full h-full"
                      allowFullScreen
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="h-16 w-16 text-primary-foreground" />
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">
                      ${course.price}
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">One-time payment • Lifetime access</p>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button
                    onClick={handleEnrollment}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 text-lg mb-3"
                  >
                    <GraduationCap className="h-5 w-5 mr-2" />
                    {enrolled ? "Continue Learning" : "Enroll Now"}
                  </Button>
                  {!enrolled && (
                    <Button variant="outline" className="w-full border-primary text-primary hover:bg-secondary">
                      Add to Wishlist
                    </Button>
                  )}
                  {enrolled && (
                    <div className="mt-2 p-3 bg-secondary border border-primary/20 rounded-lg">
                      <div className="flex items-center gap-2 text-primary">
                        <CheckCircle className="h-4 w-4" />
                        <span className="text-sm font-medium">Enrolled</span>
                      </div>
                      <p className="text-xs text-primary mt-1">You have access to all course materials</p>
                    </div>
                  )}

                  {/* What's Included */}
                  <div className="mt-6 pt-6 border-t border-border">
                    <h4 className="font-semibold text-foreground mb-3">What's included:</h4>
                    <div className="space-y-2">
                      {course.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>

        {/* Course Content Sections */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Full Description */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-primary">About This Course</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {course.fullDescription}
                  </p>
                </CardContent>
              </Card>
            </motion.section>

            {/* Curriculum */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-primary">Course Curriculum</CardTitle>
                  <p className="text-muted-foreground">
                    {course.totalLectures} lectures • {course.duration} total length
                  </p>
                </CardHeader>
                <CardContent>
                  <Accordion type="multiple" className="w-full">
                    {course.curriculum.map((module, moduleIndex) => (
                      <AccordionItem key={module.id} value={module.id}>
                        <AccordionTrigger className="text-left hover:no-underline">
                          <div className="flex items-center justify-between w-full mr-4">
                            <div>
                              <h3 className="font-semibold text-foreground">
                                Module {moduleIndex + 1}: {module.title}
                              </h3>
                              <p className="text-sm text-muted-foreground mt-1">
                                {module.lessons.length} lessons
                              </p>
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-2 pt-2">
                            {module.lessons.map((lesson, lessonIndex) => (
                              <div
                                key={lesson.id}
                                className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-secondary transition-colors"
                              >
                                <div className="flex items-center gap-3">
                                  {lesson.isPreview ? (
                                    <PlayCircle className="h-4 w-4 text-primary" />
                                  ) : (
                                    <Play className="h-4 w-4 text-muted-foreground" />
                                  )}
                                  <div>
                                    <h4 className="font-medium text-foreground">
                                      {lessonIndex + 1}. {lesson.title}
                                    </h4>
                                    {lesson.isPreview && (
                                      <Badge variant="outline" className="text-xs mt-1 text-primary border-primary/30">
                                        Preview
                                      </Badge>
                                    )}
                                  </div>
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  {lesson.duration}
                                </div>
                              </div>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </motion.section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Instructor Info */}
            <motion.section
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="text-xl text-primary">Instructor</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start gap-4">
                    <img
                      src={course.instructorImage}
                      alt={course.instructor}
                      className="w-16 h-16 rounded-full object-cover border-2 border-border"
                    />
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-foreground">{course.instructor}</h3>
                      <p className="text-primary text-sm font-medium mb-2">{course.instructorTitle}</p>
                      <p className="text-muted-foreground text-sm leading-relaxed">{course.instructorBio}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.section>

            {/* Course Stats */}
            <motion.section
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl text-primary">Course Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Students Enrolled</span>
                    <span className="font-semibold">{course.studentsEnrolled.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Average Rating</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-primary text-primary" />
                      <span className="font-semibold">{course.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Skill Level</span>
                    <Badge className={`${levelColors[course.level]} font-semibold`}>
                      {course.level}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Last Updated</span>
                    <span className="font-semibold text-sm">November 2024</span>
                  </div>
                </CardContent>
              </Card>
            </motion.section>
          </div>
        </div>
      </div>
    </div>
  );
}