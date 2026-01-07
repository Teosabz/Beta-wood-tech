import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Upload, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

const projectRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Invalid email address").max(255),
  phone: z
    .string()
    .trim()
    .min(10, "Phone number must be at least 10 digits")
    .max(20, "Phone number too long"),
  projectType: z.string().min(1, "Please select a project type"),
  budgetRange: z.string().min(1, "Please select a budget range"),
  timeline: z.string().min(1, "Please select a timeline"),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description must be less than 1000 characters"),
  address: z
    .string()
    .trim()
    .min(5, "Address must be at least 5 characters")
    .max(200),
});

type ProjectRequestFormData = z.infer<typeof projectRequestSchema>;

const ProjectRequestForm = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string>("");
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProjectRequestFormData>({
    resolver: zodResolver(projectRequestSchema),
  });

  const projectType = watch("projectType");
  const budgetRange = watch("budgetRange");
  const timeline = watch("timeline");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError("");
    const selectedFiles = Array.from(e.target.files || []);

    // Validate file types and sizes
    const validFiles = selectedFiles.filter((file) => {
      if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
        setFileError("Only JPEG, PNG, and WebP images are allowed");
        return false;
      }
      if (file.size > MAX_FILE_SIZE) {
        setFileError("File size must be less than 5MB");
        return false;
      }
      return true;
    });

    if (files.length + validFiles.length > 5) {
      setFileError("Maximum 5 images allowed");
      return;
    }

    setFiles((prev) => [...prev, ...validFiles]);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const onSubmit = async (data: ProjectRequestFormData) => {
    try {
      // Prepare WhatsApp message
      const message = `*New Project Request*%0A%0A*Name:* ${encodeURIComponent(
        data.name
      )}%0A*Email:* ${encodeURIComponent(
        data.email
      )}%0A*Phone:* ${encodeURIComponent(
        data.phone
      )}%0A*Project Type:* ${encodeURIComponent(
        data.projectType
      )}%0A*Budget Range:* ${encodeURIComponent(
        data.budgetRange
      )}%0A*Timeline:* ${encodeURIComponent(
        data.timeline
      )}%0A*Address:* ${encodeURIComponent(
        data.address
      )}%0A*Description:* ${encodeURIComponent(data.description)}%0A%0A${
        files.length > 0 ? `*Images Attached:* ${files.length} file(s)` : ""
      }`;

      // Open WhatsApp with the message
      const whatsappUrl = `https://wa.me/263788933924?text=${message}`;
      window.open(whatsappUrl, "_blank");

      toast({
        title: "Request Submitted!",
        description:
          "We'll review your project request and get back to you soon via WhatsApp.",
      });

      // Reset form
      reset();
      setFiles([]);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit request. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle className="text-3xl font-display">
          Request a Project Quote
        </CardTitle>
        <CardDescription>
          Fill out the form below and we'll get back to you with a detailed
          quote for your project.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-wood-900">
              Contact Information
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  {...register("name")}
                  placeholder="John Doe"
                  className={errors.name ? "border-destructive" : ""}
                />
                {errors.name && (
                  <p className="text-sm text-destructive">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  {...register("phone")}
                  placeholder="+263 788 933 924"
                  className={errors.phone ? "border-destructive" : ""}
                />
                {errors.phone && (
                  <p className="text-sm text-destructive">
                    {errors.phone.message}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                {...register("email")}
                placeholder="sabetamatthew@.com"
                className={errors.email ? "border-destructive" : ""}
              />
              {errors.email && (
                <p className="text-sm text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Project Address *</Label>
              <Input
                id="address"
                {...register("address")}
                placeholder="367th Street, Harare"
                className={errors.address ? "border-destructive" : ""}
              />
              {errors.address && (
                <p className="text-sm text-destructive">
                  {errors.address.message}
                </p>
              )}
            </div>
          </div>

          {/* Project Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-wood-900">
              Project Details
            </h3>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="projectType">Project Type *</Label>
                <Select
                  value={projectType}
                  onValueChange={(value) => setValue("projectType", value)}
                >
                  <SelectTrigger
                    className={errors.projectType ? "border-destructive" : ""}
                  >
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ceilings">Ceilings</SelectItem>
                    <SelectItem value="cupboards">Fitted Cupboards</SelectItem>
                    <SelectItem value="wall-panels">Wall Panels</SelectItem>
                    <SelectItem value="furniture">Custom Furniture</SelectItem>
                    <SelectItem value="multiple">Multiple Services</SelectItem>
                  </SelectContent>
                </Select>
                {errors.projectType && (
                  <p className="text-sm text-destructive">
                    {errors.projectType.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="budgetRange">Budget Range *</Label>
                <Select
                  value={budgetRange}
                  onValueChange={(value) => setValue("budgetRange", value)}
                >
                  <SelectTrigger
                    className={errors.budgetRange ? "border-destructive" : ""}
                  >
                    <SelectValue placeholder="Select range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="under-500">Under $500</SelectItem>
                    <SelectItem value="500-1500">$500 - $1,500</SelectItem>
                    <SelectItem value="1500-3000">$1,500 - $3,000</SelectItem>
                    <SelectItem value="3000-5000">$3,000 - $5,000</SelectItem>
                    <SelectItem value="over-5000">Over $5,000</SelectItem>
                  </SelectContent>
                </Select>
                {errors.budgetRange && (
                  <p className="text-sm text-destructive">
                    {errors.budgetRange.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="timeline">Timeline *</Label>
                <Select
                  value={timeline}
                  onValueChange={(value) => setValue("timeline", value)}
                >
                  <SelectTrigger
                    className={errors.timeline ? "border-destructive" : ""}
                  >
                    <SelectValue placeholder="Select timeline" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="urgent">Urgent (1-2 weeks)</SelectItem>
                    <SelectItem value="soon">Soon (2-4 weeks)</SelectItem>
                    <SelectItem value="flexible">
                      Flexible (1-2 months)
                    </SelectItem>
                    <SelectItem value="planning">
                      Planning (3+ months)
                    </SelectItem>
                  </SelectContent>
                </Select>
                {errors.timeline && (
                  <p className="text-sm text-destructive">
                    {errors.timeline.message}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Project Description *</Label>
              <Textarea
                id="description"
                {...register("description")}
                placeholder="Please describe your project requirements, dimensions, preferred materials, and any specific design ideas..."
                rows={5}
                className={errors.description ? "border-destructive" : ""}
              />
              {errors.description && (
                <p className="text-sm text-destructive">
                  {errors.description.message}
                </p>
              )}
            </div>
          </div>

          {/* File Upload */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-wood-900">
              Inspiration Images (Optional)
            </h3>
            <p className="text-sm text-muted-foreground">
              Upload up to 5 images of designs you like or your current space
              (Max 5MB each)
            </p>

            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-colors">
              <Input
                type="file"
                id="fileUpload"
                accept="image/jpeg,image/jpg,image/png,image/webp"
                multiple
                onChange={handleFileChange}
                className="hidden"
              />
              <Label
                htmlFor="fileUpload"
                className="cursor-pointer flex flex-col items-center gap-2"
              >
                <Upload className="h-10 w-10 text-muted-foreground" />
                <span className="text-sm font-medium">
                  Click to upload images
                </span>
                <span className="text-xs text-muted-foreground">
                  JPEG, PNG, WebP (Max 5MB)
                </span>
              </Label>
            </div>

            {fileError && (
              <p className="text-sm text-destructive">{fileError}</p>
            )}

            {files.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {files.map((file, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={URL.createObjectURL(file)}
                      alt={`Upload ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="absolute top-2 right-2 bg-destructive text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-4 w-4" />
                    </button>
                    <p className="text-xs text-muted-foreground mt-1 truncate">
                      {file.name}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full bg-accent hover:bg-accent/90 text-white"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Submit Project Request"}
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            By submitting this form, you agree to be contacted via WhatsApp
            regarding your project request.
          </p>
        </form>
      </CardContent>
    </Card>
  );
};

export default ProjectRequestForm;
