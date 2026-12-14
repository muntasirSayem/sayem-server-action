"use client";

import { CirclePlus } from "@gravity-ui/icons";
import {
  Button,
  Form,
  Input,
  Label,
  Modal,
  Surface,
  TextField,
  useOverlayState,
  Select,
  ListBox,
  FieldError,
} from "@heroui/react";

export function AddTask({ createATask }) {
  const state = useOverlayState();

  return (
    <Modal state={state}>
      <Button variant="secondary">Add Task</Button>

      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />

            <Modal.Header>
              <Modal.Icon className="bg-accent-soft text-accent-soft-foreground">
                <CirclePlus className="size-5" />
              </Modal.Icon>

              <Modal.Heading>Add Task</Modal.Heading>

              <p className="mt-1.5 text-sm leading-5 text-muted">
                Fill out the form below and we'll get back to you. The modal
                adapts automatically when the keyboard appears on mobile.
              </p>
            </Modal.Header>

            <Modal.Body className="p-6">
              <Surface variant="default">
                {/* Form  */}
                <Form
                  action={createATask}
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
                  <Select
                    name="priority"
                    className="w-full"
                    placeholder="Select one"
                  >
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
                  <Modal.Footer>
                    <Button slot="close" variant="secondary">
                      Cancel
                    </Button>

                    <Button form="contact-form" type="submit">
                      Submit Task
                    </Button>
                  </Modal.Footer>
                </Form>
              </Surface>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
