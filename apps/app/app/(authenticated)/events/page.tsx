"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@repo/design-system/components/ui/button"
import { Input } from "@repo/design-system/components/ui/input"
import { Label } from "@repo/design-system/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@repo/design-system/components/ui/card"

import { Trash2, Search, Edit2, Calendar } from "lucide-react"
import EventRow from "./ui/event-list"

interface Event {
    id: string
    name: string
    date: string
}

export default function EventsPage() {
    const [events, setEvents] = useState<Event[]>([])
    const [eventName, setEventName] = useState("")
    const [eventDate, setEventDate] = useState("")
    const [searchTerm, setSearchTerm] = useState("")
    const [dateFilter, setDateFilter] = useState("")
    const [editingId, setEditingId] = useState<string | null>(null)
    const [error, setError] = useState("")
    // const { toast } = useToast()

    useEffect(() => {
        const savedEvents = localStorage.getItem("events")
        if (savedEvents) {
            setEvents(JSON.parse(savedEvents))
        }
    }, [])

    useEffect(() => {
        localStorage.setItem("events", JSON.stringify(events))
    }, [events])

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setError("")

        if (!eventName.trim() || !eventDate) {
            return
        }

        const isDuplicate = events.some(
            (event) => event.name.toLowerCase() === eventName.trim().toLowerCase() && event.id !== editingId,
        )

        if (isDuplicate) {
            setError("An event with this name already exists")
            return
        }

        if (editingId) {
            setEvents((prev) =>
                prev.map((event) => (event.id === editingId ? { ...event, name: eventName.trim(), date: eventDate } : event)),
            )
            setEditingId(null)
            // toast({
            //     title: "Event Updated",
            //     description: `"${eventName.trim()}" has been successfully updated.`,
            // })
        } else {
            const newEvent: Event = {
                id: Date.now().toString(),
                name: eventName.trim(),
                date: eventDate,
            }
            setEvents((prev) => [...prev, newEvent])
            // toast({
            //     title: "Event Added",
            //     description: `"${eventName.trim()}" has been successfully added.`,
            // })
        }

        setEventName("")
        setEventDate("")
    }

    const editEvent = (event: Event) => {
        setEventName(event.name)
        setEventDate(event.date)
        setEditingId(event.id)
        setError("")
        window.scrollTo({ top: 0, behavior: "smooth" })
    }

    const cancelEdit = () => {
        setEventName("")
        setEventDate("")
        setEditingId(null)
        setError("")
    }

    const deleteEvent = (id: string) => {
        const eventToDelete = events.find((event) => event.id === id)
        setEvents((prev) => prev.filter((event) => event.id !== id))
        if (eventToDelete) {
            // toast({
            //     title: "Event Deleted",
            //     description: `"${eventToDelete.name}" has been successfully deleted.`,
            //     variant: "destructive",
            // })
        }
    }

    const filteredEvents = events
        .filter((event) => event.name.toLowerCase().includes(searchTerm.toLowerCase()))
        .filter((event) => {
            if (!dateFilter) return true
            return event.date === dateFilter
        })
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
        })
    }

    return (
        <div className="min-h-screen bg-background p-4">
            <div className="mx-auto max-w-2xl space-y-6">
                <div className="text-center">
                    <h1 className="text-3xl font-bold tracking-tight">Event Manager</h1>
                    <p className="text-muted-foreground mt-2">Add and manage your events</p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>{editingId ? "Edit Event" : "Add New Event"}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="eventName">Event Name *</Label>
                                <Input
                                    id="eventName"
                                    type="text"
                                    value={eventName}
                                    onChange={(e) => setEventName(e.target.value)}
                                    placeholder="Enter event name"
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="eventDate">Date *</Label>
                                <Input
                                    id="eventDate"
                                    type="date"
                                    value={eventDate}
                                    onChange={(e) => setEventDate(e.target.value)}
                                    required
                                />
                            </div>

                            {error && <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</div>}

                            <div className="flex gap-2">
                                <Button type="submit" className="flex-1">
                                    {editingId ? "Update Event" : "Add Event"}
                                </Button>
                                {editingId && (
                                    <Button type="button" variant="outline" onClick={cancelEdit}>
                                        Cancel
                                    </Button>
                                )}
                            </div>
                        </form>
                    </CardContent>
                </Card>

                {events.length > 0 && (
                    <Card>
                        <CardContent className="pt-6">
                            <div className="space-y-3">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        type="text"
                                        placeholder="Search events by name..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="pl-10"
                                    />
                                </div>
                                <div className="relative">
                                    <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        type="date"
                                        placeholder="Filter by date..."
                                        value={dateFilter}
                                        onChange={(e) => setDateFilter(e.target.value)}
                                        className="pl-10"
                                    />
                                </div>
                                {(searchTerm || dateFilter) && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => {
                                            setSearchTerm("")
                                            setDateFilter("")
                                        }}
                                        className="w-full"
                                    >
                                        Clear Filters
                                    </Button>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                )}

                <Card>
                    <CardHeader>
                        <CardTitle>Events ({filteredEvents.length})</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {filteredEvents.length === 0 ? (
                            <div className="text-center py-8 text-muted-foreground">
                                {events.length === 0 ? "No events added yet" : "No events match your filters"}
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {filteredEvents.map((event) => (
                                    <EventRow
                                        key={event.id}
                                        event={event}
                                        editEvent={editEvent}
                                        deleteEvent={deleteEvent}
                                        formatDate={formatDate}
                                    />
                                ))}

                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
