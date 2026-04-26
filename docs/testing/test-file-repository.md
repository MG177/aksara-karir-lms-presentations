# Test: File Repository (Upload, Stream, List, Delete)

[Home](../README.md) > [Testing](./README.md) > File Repository

## Prerequisites

- App running: `npm run dev` (default `http://localhost:3000`).
- R2 env set: `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME` in `.env.local`.
- (Optional) A real video file (e.g. `.mp4`) or any small file for manual upload on the dev page.

---

## Test steps (manual)

### 1. Upload URL

| Step | Action                                                                                                                                           | Expected                                     |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| 1.1  | Call `POST /api/files/upload-url` with body `{ "contextType": "course_material", "contextId": "00000000-0000-0000-0000-000000000001", "fileType": "mp4", "filename": "test.mp4" }`. | 200, JSON with `uploadUrl`, `key`, `fileId`. |
| 1.2  | Same with missing `contextType` and `contextId` (and no `courseId`).                                                                             | 400, error message.                          |
| 1.3  | Same with missing `filename`.                                                                                                                    | 400, error message.                          |

### 2. Upload to R2 and complete

| Step | Action                                                                                | Expected                                        |
| ---- | ------------------------------------------------------------------------------------- | ----------------------------------------------- |
| 2.1  | From 1.1: use `uploadUrl` and upload a file with `PUT` and `Content-Type: video/mp4`. | 200 from R2.                                    |
| 2.2  | Call `POST /api/files/complete-upload` with `{ "fileId": "<fileId from 1.1>" }`.      | 200, JSON file record with `storage_key`, `id`. |
| 2.3  | Call complete-upload with invalid `fileId`.                                           | 404.                                            |

### 3. Stream URL

| Step | Action                                       | Expected                                            |
| ---- | -------------------------------------------- | --------------------------------------------------- |
| 3.1  | `GET /api/files/stream-url?id=<fileId>`.     | 200, `{ "url": "https://..." }`.                    |
| 3.2  | Open `url` in browser or curl.               | Video (or file) loads; for video, Range/seek works. |
| 3.3  | `GET /api/files/stream-url?id=invalid-uuid`. | 404.                                                |
| 3.4  | `GET /api/files/stream-url` (no `id`).       | 400.                                                |

### 4. List files

| Step | Action                                                          | Expected                                   |
| ---- | --------------------------------------------------------------- | ------------------------------------------ |
| 4.1  | `GET /api/files?contextType=course_material&contextId=00000000-0000-0000-0000-000000000001`. | 200, JSON array; includes file from 2.2. |
| 4.2  | `GET /api/files` (no `contextType` or `contextId`).             | 400.                                     |

### 5. Get one file

| Step | Action                              | Expected                 |
| ---- | ----------------------------------- | ------------------------ |
| 5.1  | `GET /api/files/<fileId>`.          | 200, single file object. |
| 5.2  | `GET /api/files/non-existent-uuid`. | 404.                     |

### 6. Delete

| Step | Action                              | Expected                |
| ---- | ----------------------------------- | ----------------------- |
| 6.1  | `DELETE /api/files/<fileId>`.       | 200, `{ "ok": true }`.  |
| 6.2  | List files again.                   | File no longer in list. |
| 6.3  | `DELETE /api/files/<fileId>` again. | 404.                    |

### 7. Dev page (UI)

| Step | Action                                        | Expected                                                                 |
| ---- | --------------------------------------------- | ------------------------------------------------------------------------ |
| 7.1  | Open `/dev/files`.                            | Page loads; Upload section and Files list visible.                       |
| 7.2  | Choose a file (video or PDF), upload.         | "Preparing…" then "Uploading…" then "Finalizing…"; file appears in list. |
| 7.3  | For a video row, press play.                  | Video plays; seeking works.                                              |
| 7.4  | For a non-video row, click "Open / download". | New tab opens with file or download.                                     |
| 7.5  | Click Delete on a file, confirm.              | Row disappears; list refreshes.                                          |
| 7.6  | Change Course ID, click Refresh.              | List updates for that course.                                            |

---

## Automated script

Run the API flow (upload-url → PUT → complete-upload → stream-url → list → get → delete) with:

```bash
./scripts/test-file-repository-api.sh
```

Optional:

```bash
BASE_URL=http://localhost:3000 ./scripts/test-file-repository-api.sh
TEST_FILE=./path/to/video.mp4 ./scripts/test-file-repository-api.sh
```

See script header for requirements (curl, jq recommended).

---

## Related

- [File repository implementation](../features/feat-file-repository-implementation.md)
- [File repository feature](../features/feat-file-repository.md)
