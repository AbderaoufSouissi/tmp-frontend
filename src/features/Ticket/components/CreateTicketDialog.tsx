import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { MAX_DESCRIPTION_LENGTH, TicketPriority, TicketType } from "../types/ticket";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Plus } from "lucide-react";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText, InputGroupTextarea } from "@/components/ui/input-group";
import { useState } from "react";
import React from "react";
import { TicketAttachmentUpload } from "./TicketAttachmentUpload"
import { ScrollArea } from "@/components/ui/scroll-area";
const CreateTicketDialog = () => {
  const [description, setDescription] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const priorities = Object.values(TicketPriority);
  const types = Object.values(TicketType);

  const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value.slice(0, MAX_DESCRIPTION_LENGTH);
    setDescription(value);
  };

  const handleFilesChange = (uploadedFiles: File[]) => {
    setFiles(uploadedFiles);
  };

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    files.forEach((file) => formData.append("files", file));
    
    // TODO: Submit formData to API
    console.log("Submitting ticket:", Object.fromEntries(formData));
    
    // Reset form
    setDescription("");
    setFiles([]);
  };


  return (
    <Dialog>
      <form onSubmit={handleSubmit}>
        <DialogTrigger asChild>
          
          <Button><Plus className="h-4 w-4" /> New Ticket</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-lg">Create Ticket</DialogTitle>
            <DialogDescription>
              Fill in the details to create a new ticket.
            </DialogDescription>
          </DialogHeader>
           <ScrollArea className="max-h-[60vh] pr-4">
          <FieldGroup className="gap-3">
            <Field className="gap-1">
      <FieldLabel htmlFor="title">Title</FieldLabel>
      <InputGroup >
        <InputGroupInput
                  id="title"
                  name="title"
                  placeholder="Ticket title"
                  className="w-full"
        />
      </InputGroup>
    </Field>
            <Field className="gap-1">
        <FieldLabel htmlFor="description">Description</FieldLabel>
        <InputGroup>
          <InputGroupTextarea
                    id="description"
                    name="description"
            placeholder="Describe the issue, including what you expected to happen and what actually happened…"
            value={description}
            onChange={handleDescriptionChange}
          />
          <InputGroupAddon align="block-end">
            <InputGroupText>{description.length}/{MAX_DESCRIPTION_LENGTH}</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
            </Field>
            
            <div className="grid grid-cols-2 gap-2">
          <Field className="gap-1">
      <FieldLabel>Priority</FieldLabel>
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Choose priority" />
        </SelectTrigger>
        <SelectContent>
                  <SelectGroup>{
                  priorities.map((priority) => (
                    <SelectItem key={priority} value={priority}>
                      {priority}
                    </SelectItem>
                  ))}
          </SelectGroup>
        </SelectContent>
      </Select>
            </Field>
                <Field className="gap-1">
      <FieldLabel>Type</FieldLabel>
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Choose type" />
        </SelectTrigger>
        <SelectContent>
                  <SelectGroup>{
                  types.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
          </SelectGroup>
        </SelectContent>
      </Select>
              </Field>
            </div>
<Field>
              <TicketAttachmentUpload onFilesChange={handleFilesChange} />
            </Field>
            </FieldGroup>
            </ScrollArea>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
};

export default CreateTicketDialog;
