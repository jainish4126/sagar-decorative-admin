import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Search, Download, Mail, Phone, Calendar, Trash2, CheckCheck, MessageSquare
} from "lucide-react";
import { contacts } from "@/lib/mockData";
import PageHeader from "@/components/admin/PageHeader";
import { format } from "date-fns";

export default function Message() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const filtered = contacts.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || (filter === "unread" && !c.read) || (filter === "read" && c.read);
    return matchSearch && matchFilter;
  });

  return (
    <div>
      <PageHeader
        title="Contact Form Submissions"
        description={`${contacts.length} messages · ${contacts.filter(c => !c.read).length} unread`}
        actions={
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" /> Export CSV
          </Button>
        }
      />

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search messages..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-10 bg-card"
          />
        </div>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-full sm:w-[160px] bg-card">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Messages</SelectItem>
            <SelectItem value="unread">Unread</SelectItem>
            <SelectItem value="read">Read</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        {filtered.map(contact => (
          <Card
            key={contact.id}
            className={`border-0 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer ${!contact.read ? "ring-1 ring-primary/20 bg-primary/[0.02]" : ""}`}
            onClick={() => setSelected(contact)}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <div className={`w-2.5 h-2.5 rounded-full mt-2 shrink-0 ${!contact.read ? "bg-primary" : "bg-transparent"}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-sm">{contact.name}</h3>
                      <div className="flex items-center gap-3 mt-0.5 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {contact.email}</span>
                        <span className="flex items-center gap-1 hidden sm:flex"><Phone className="w-3 h-3" /> {contact.phone}</span>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {format(new Date(contact.date), "MMM d, yyyy")}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{contact.message}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">No messages found</p>
          </div>
        )}
      </div>

      {/* Message Detail Dialog */}
      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="sm:max-w-lg">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display">Message from {selected.name}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-xl text-sm">
                  <div>
                    <p className="text-muted-foreground text-xs">Email</p>
                    <p className="font-medium mt-0.5">{selected.email}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Phone</p>
                    <p className="font-medium mt-0.5">{selected.phone}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-muted-foreground text-xs">Date</p>
                    <p className="font-medium mt-0.5">{format(new Date(selected.date), "MMMM d, yyyy 'at' h:mm a")}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium mb-2">Message</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{selected.message}</p>
                </div>
                <div>
                  <p className="text-sm font-medium mb-2">Admin Notes</p>
                  <Textarea placeholder="Add notes about this inquiry..." defaultValue={selected.notes} className="min-h-[80px]" />
                </div>
                <div className="flex gap-2 pt-2">
                  <Button size="sm" className="bg-primary hover:bg-primary/90">
                    <Mail className="w-4 h-4 mr-2" /> Reply via Email
                  </Button>
                  <Button size="sm" variant="outline">
                    <CheckCheck className="w-4 h-4 mr-2" /> Mark as {selected.read ? "Unread" : "Read"}
                  </Button>
                  <Button size="sm" variant="ghost" className="text-destructive ml-auto">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}