class Attachment {
    id: number;
    taskId: number;
    filename: string;
    size: number;
    url: string;
    uploadedAt: Date;

    constructor(id: number, taskId: number, filename: string, size: number, url: string) {
        this.id = id;
        this.taskId = taskId;
        this.filename = filename;
        this.size = size;
        this.url = url;
        this.uploadedAt = new Date();
    }
}

export class AttachmentService {
    private attachments: Attachment[];
    private nextId: number;

    constructor() {
        this.attachments = [];
        this.nextId = 1;
    }

    addAttachment(taskId: number, attachment: { filename: string; size: number; url: string }): void {
        const newAttachment = new Attachment(
            this.nextId,
            taskId,
            attachment.filename,
            attachment.size,
            attachment.url
        );
        this.attachments.push(newAttachment);
        this.nextId++;
    }

    getAttachments(taskId: number): Attachment[] {
        return this.attachments.filter(attachment => attachment.taskId === taskId);
    }

    removeAttachment(attachmentId: number): void {
        this.attachments = this.attachments.filter(attachment => attachment.id !== attachmentId);
    }
}