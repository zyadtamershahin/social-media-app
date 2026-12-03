import multer from "multer"
import { multer_enum } from "../enums/multer.enum"
import {tmpdir} from 'os'


export const upload = ({
  storageKey = multer_enum.disk_storage,
}: {
  storageKey?: multer_enum;
} = {}) => {
  const storage =
    storageKey === multer_enum.memory_storage
      ? multer.memoryStorage()
      : multer.diskStorage({
          destination: (req, file, cb) => {
            cb(null, tmpdir());
          },
          filename: (req, file, cb) => {
            const uniqueName = `${Date.now()}-${file.originalname}`;
            cb(null, uniqueName);
          },
        });

  return multer({ storage });
};