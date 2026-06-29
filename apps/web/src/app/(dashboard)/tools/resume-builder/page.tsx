'use client';

import { useState } from 'react';
import { UserCircle, Download, Plus, Trash2, GripVertical } from 'lucide-react';
import { toast } from 'sonner';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { ToolLayout } from '@/components/tools/tool-layout';
import { generateId } from '@/lib/utils';

interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
}

interface ResumeData {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: string;
}

const initialResumeData: ResumeData = {
  fullName: '',
  email: '',
  phone: '',
  location: '',
  website: '',
  linkedin: '',
  summary: '',
  experience: [
    {
      id: generateId(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: '',
    },
  ],
  education: [
    {
      id: generateId(),
      school: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
    },
  ],
  skills: '',
};

export default function ResumeBuilderPage() {
  const [resume, setResume] = useState<ResumeData>(initialResumeData);
  const [activeTab, setActiveTab] = useState('personal');

  const updateField = (field: keyof ResumeData, value: string) => {
    setResume((prev) => ({ ...prev, [field]: value }));
  };

  const addExperience = () => {
    setResume((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        { id: generateId(), company: '', position: '', startDate: '', endDate: '', description: '' },
      ],
    }));
  };

  const removeExperience = (id: string) => {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.filter((e) => e.id !== id),
    }));
  };

  const updateExperience = (id: string, field: keyof Experience, value: string) => {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    }));
  };

  const addEducation = () => {
    setResume((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        { id: generateId(), school: '', degree: '', field: '', startDate: '', endDate: '' },
      ],
    }));
  };

  const removeEducation = (id: string) => {
    setResume((prev) => ({
      ...prev,
      education: prev.education.filter((e) => e.id !== id),
    }));
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    setResume((prev) => ({
      ...prev,
      education: prev.education.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    }));
  };

  const downloadResume = () => {
    toast.info('PDF generation requires the backend API. Connect to NestJS server for full resume export.');
  };

  return (
    <ToolLayout
      title="Resume Builder"
      description="Build ATS-friendly professional resumes with guided sections"
      badge="Free"
      gradient="from-emerald-500 to-green-500"
      icon={<UserCircle className="h-5 w-5 text-white" />}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-4 w-full">
              <TabsTrigger value="personal">Personal</TabsTrigger>
              <TabsTrigger value="experience">Experience</TabsTrigger>
              <TabsTrigger value="education">Education</TabsTrigger>
              <TabsTrigger value="skills">Skills</TabsTrigger>
            </TabsList>

            <TabsContent value="personal" className="mt-4">
              <Card>
                <CardContent className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 space-y-2">
                      <Label>Full Name</Label>
                      <Input
                        placeholder="John Doe"
                        value={resume.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Email</Label>
                      <Input
                        type="email"
                        placeholder="john@example.com"
                        value={resume.email}
                        onChange={(e) => updateField('email', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Phone</Label>
                      <Input
                        placeholder="+1 (555) 123-4567"
                        value={resume.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Location</Label>
                      <Input
                        placeholder="San Francisco, CA"
                        value={resume.location}
                        onChange={(e) => updateField('location', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Website</Label>
                      <Input
                        placeholder="https://johndoe.com"
                        value={resume.website}
                        onChange={(e) => updateField('website', e.target.value)}
                      />
                    </div>
                    <div className="col-span-2 space-y-2">
                      <Label>LinkedIn</Label>
                      <Input
                        placeholder="https://linkedin.com/in/johndoe"
                        value={resume.linkedin}
                        onChange={(e) => updateField('linkedin', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Professional Summary</Label>
                    <Textarea
                      placeholder="Experienced software engineer with 5+ years..."
                      value={resume.summary}
                      onChange={(e) => updateField('summary', e.target.value)}
                      rows={4}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="experience" className="mt-4">
              <Card>
                <CardContent className="p-6 space-y-6">
                  {resume.experience.map((exp, index) => (
                    <div key={exp.id}>
                      {index > 0 && <Separator className="mb-6" />}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                          <h4 className="text-sm font-medium">Experience {index + 1}</h4>
                        </div>
                        {resume.experience.length > 1 && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive"
                            onClick={() => removeExperience(exp.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Company</Label>
                          <Input
                            placeholder="Company name"
                            value={exp.company}
                            onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Position</Label>
                          <Input
                            placeholder="Job title"
                            value={exp.position}
                            onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Start Date</Label>
                          <Input
                            placeholder="Jan 2020"
                            value={exp.startDate}
                            onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>End Date</Label>
                          <Input
                            placeholder="Present"
                            value={exp.endDate}
                            onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                          />
                        </div>
                        <div className="col-span-2 space-y-2">
                          <Label>Description</Label>
                          <Textarea
                            placeholder="Describe your responsibilities and achievements..."
                            value={exp.description}
                            onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                            rows={3}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="w-full" onClick={addExperience}>
                    <Plus className="h-4 w-4 mr-1" />
                    Add Experience
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="education" className="mt-4">
              <Card>
                <CardContent className="p-6 space-y-6">
                  {resume.education.map((edu, index) => (
                    <div key={edu.id}>
                      {index > 0 && <Separator className="mb-6" />}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                          <h4 className="text-sm font-medium">Education {index + 1}</h4>
                        </div>
                        {resume.education.length > 1 && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive"
                            onClick={() => removeEducation(edu.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>School</Label>
                          <Input
                            placeholder="University name"
                            value={edu.school}
                            onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Degree</Label>
                          <Input
                            placeholder="Bachelor's, Master's..."
                            value={edu.degree}
                            onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Field of Study</Label>
                          <Input
                            placeholder="Computer Science"
                            value={edu.field}
                            onChange={(e) => updateEducation(edu.id, 'field', e.target.value)}
                          />
                        </div>
                        <div className="space-y-2 grid grid-cols-2 gap-2">
                          <div className="space-y-2">
                            <Label>Start</Label>
                            <Input
                              placeholder="2016"
                              value={edu.startDate}
                              onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>End</Label>
                            <Input
                              placeholder="2020"
                              value={edu.endDate}
                              onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="w-full" onClick={addEducation}>
                    <Plus className="h-4 w-4 mr-1" />
                    Add Education
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="skills" className="mt-4">
              <Card>
                <CardContent className="p-6 space-y-4">
                  <div className="space-y-2">
                    <Label>Skills</Label>
                    <Textarea
                      placeholder="JavaScript, TypeScript, React, Node.js, Python, AWS, Docker, Kubernetes..."
                      value={resume.skills}
                      onChange={(e) => updateField('skills', e.target.value)}
                      rows={6}
                    />
                    <p className="text-xs text-muted-foreground">
                      Separate skills with commas. These will be formatted automatically.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-6">
          <Card className="sticky top-20">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Resume Preview</CardTitle>
                <Button variant="gradient" size="sm" onClick={downloadResume}>
                  <Download className="h-4 w-4 mr-1" />
                  Download PDF
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl border bg-white text-gray-900 p-8 min-h-[600px] shadow-inner text-[11px] leading-relaxed">
                {resume.fullName ? (
                  <div className="text-center mb-4 pb-3 border-b border-gray-200">
                    <h2 className="text-xl font-bold text-gray-900">{resume.fullName}</h2>
                    <div className="flex items-center justify-center gap-2 mt-1 text-gray-600 flex-wrap">
                      {resume.email && <span>{resume.email}</span>}
                      {resume.phone && (
                        <>
                          {resume.email && <span className="text-gray-300">|</span>}
                          <span>{resume.phone}</span>
                        </>
                      )}
                      {resume.location && (
                        <>
                          <span className="text-gray-300">|</span>
                          <span>{resume.location}</span>
                        </>
                      )}
                    </div>
                    {(resume.website || resume.linkedin) && (
                      <div className="flex items-center justify-center gap-2 mt-0.5 text-blue-600">
                        {resume.website && <span>{resume.website}</span>}
                        {resume.linkedin && (
                          <>
                            {resume.website && <span className="text-gray-300">|</span>}
                            <span>{resume.linkedin}</span>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center mb-6 pb-4 border-b border-gray-200">
                    <h2 className="text-xl font-bold text-gray-300">Your Name</h2>
                    <p className="text-gray-300 mt-1">email@example.com | (555) 123-4567</p>
                  </div>
                )}

                {resume.summary && (
                  <div className="mb-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-1 border-b border-gray-200 pb-0.5">
                      Professional Summary
                    </h3>
                    <p className="text-gray-700">{resume.summary}</p>
                  </div>
                )}

                {resume.experience.some((e) => e.company || e.position) && (
                  <div className="mb-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-1 border-b border-gray-200 pb-0.5">
                      Experience
                    </h3>
                    {resume.experience
                      .filter((e) => e.company || e.position)
                      .map((exp) => (
                        <div key={exp.id} className="mb-2">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-semibold text-gray-900">{exp.position || 'Position'}</p>
                              <p className="text-gray-600">{exp.company || 'Company'}</p>
                            </div>
                            {(exp.startDate || exp.endDate) && (
                              <p className="text-gray-500 text-[10px] whitespace-nowrap">
                                {exp.startDate} {exp.endDate ? `- ${exp.endDate}` : ''}
                              </p>
                            )}
                          </div>
                          {exp.description && (
                            <p className="text-gray-700 mt-0.5">{exp.description}</p>
                          )}
                        </div>
                      ))}
                  </div>
                )}

                {resume.education.some((e) => e.school || e.degree) && (
                  <div className="mb-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-1 border-b border-gray-200 pb-0.5">
                      Education
                    </h3>
                    {resume.education
                      .filter((e) => e.school || e.degree)
                      .map((edu) => (
                        <div key={edu.id} className="mb-2">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-semibold text-gray-900">
                                {edu.degree} {edu.field ? `in ${edu.field}` : ''}
                              </p>
                              <p className="text-gray-600">{edu.school}</p>
                            </div>
                            {(edu.startDate || edu.endDate) && (
                              <p className="text-gray-500 text-[10px] whitespace-nowrap">
                                {edu.startDate} {edu.endDate ? `- ${edu.endDate}` : ''}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                  </div>
                )}

                {resume.skills && (
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-1 border-b border-gray-200 pb-0.5">
                      Skills
                    </h3>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {resume.skills.split(',').map((skill, i) => (
                        <span
                          key={i}
                          className="px-1.5 py-0.5 bg-gray-100 rounded text-gray-700 text-[10px]"
                        >
                          {skill.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {!resume.fullName &&
                  !resume.summary &&
                  !resume.experience.some((e) => e.company) &&
                  !resume.skills && (
                    <div className="text-center text-gray-300 mt-8">
                      <p className="text-sm">Start filling in your details to see a live preview</p>
                    </div>
                  )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </ToolLayout>
  );
}
