"use client"

import { Button } from "@repo/design-system/components/ui/button"
import {
    AlertDialog,
    AlertDialogTrigger,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogCancel,
    AlertDialogAction,
} from "@repo/design-system/components/ui/alert-dialog"
import { Edit2, Trash2 } from "lucide-react"

type Event = {
    id: string
    name: string
    date: string
}

type EventRowProps = {
    event: Event
    editEvent: (event: Event) => void
    deleteEvent: (id: string) => void
    formatDate: (date: string) => string
}

export default function EventRow({
    event,
    editEvent,
    deleteEvent,
    formatDate,
}: EventRowProps) {
    return (
        <div
            key={event.id}
            className="flex items-center justify-between p-4 border rounded-lg bg-card"
        >
            <div className="flex-1">
                <h3 className="font-medium">{event.name}</h3>
                <p className="text-sm text-muted-foreground">
                    {formatDate(event.date)}
                </p>
            </div>

            <div className="flex gap-2">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => editEvent(event)}
                    className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                >
                    <Edit2 className="h-4 w-4" />
                </Button>

                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button
                            variant="outline"
                            size="sm"
                            className="text-destructive hover:text-destructive-foreground hover:bg-destructive bg-transparent"
                        >
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </AlertDialogTrigger>

                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Delete Event</AlertDialogTitle>
                            <AlertDialogDescription>
                                Are you sure you want to delete "{event.name}"? This action cannot
                                be undone.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                                onClick={() => deleteEvent(event.id)}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                                Delete
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </div>
        </div>
    )
}
