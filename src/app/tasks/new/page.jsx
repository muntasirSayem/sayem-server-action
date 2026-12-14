"use client";

import { newTaskAction } from "@/lib/actions";
import {
  Form,
  Input,
  Label,
  TextField,
  Select,
  ListBox,
  Button,
  FieldError,
} from "@heroui/react";
import React from "react";

const NewTask = () => {
  return (
    <div>
      <h2 className="text-5xl mb-4">Add a new task</h2>
      <div>
        <Form
          action={newTaskAction}
          className="flex flex-col gap-4"
          id="contact-form"
        >
          {/* Title */}
          <TextField
            isRequired
            minLength={8}
            maxLength={20}
            validate={(value) => {
              if (value.length < 8) {
                return "Title must be at least 8 characters.";
              }
            }}
            className="w-full"
            name="title"
            type="text"
            variant="secondary"
          >
            <Label>Title</Label>
            <Input placeholder="Enter your title" />
            <FieldError></FieldError>
          </TextField>

          {/* Description  */}
          <TextField
            className="w-full"
            name="description"
            type="textarea"
            variant="secondary"
          >
            <Label>Description</Label>
            <Input placeholder="Enter your description" />
          </TextField>
          {/* Priority */}
          <Select name="priority" className="w-full" placeholder="Select one">
            <Label>State</Label>
            <Select.Trigger>
              <Select.Value />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Popover>
              <ListBox>
                <ListBox.Item id="high" textValue="High">
                  High
                  <ListBox.ItemIndicator />
                </ListBox.Item>
                <ListBox.Item id="medium" textValue="Medium">
                  Medium
                  <ListBox.ItemIndicator />
                </ListBox.Item>
                <ListBox.Item id="low" textValue="Low">
                  Low
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              </ListBox>
            </Select.Popover>
          </Select>

          {/* Footer  */}
          <div className="flex flex-row gap-4 items-center justify-center">
            <Button slot="close" variant="secondary">
              Cancel
            </Button>

            <Button form="contact-form" type="submit">
              Submit Task
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default NewTask;
