// The site's own small icon set: solid shapes, square ends, 24 unit grid.
const solid = (d) => function Icon({ size = 18, className, ...rest }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden="true" {...rest}><path d={d} fillRule="evenodd" /></svg>;
};
const line = (d, width = 2.6) => function Icon({ size = 18, className, ...rest }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={width} className={className} aria-hidden="true" {...rest}><path d={d} /></svg>;
};

export const Play = solid("M6 3.5 20.5 12 6 20.5z");
export const Pause = solid("M5 4h5v16H5zM14 4h5v16h-5z");
export const Stop = solid("M5 5h14v14H5z");
export const Moon = solid("M14.5 2.5A10 10 0 1 0 21.5 15 8.2 8.2 0 0 1 14.5 2.5z");
export const Sun = solid("M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zM11 1h2v3.5h-2zM11 19.500h2V23h-2zM1 11h3.500v2H1zM19.500 11H23v2h-3.500zM3.500 4.900 4.900 3.500 7.400 6 6 7.400zM16.600 18 18 16.600l2.500 2.500-1.400 1.400zM18 7.400 16.600 6l2.500-2.500 1.400 1.400zM6 16.600 7.400 18l-2.500 2.500-1.400-1.400z");
export const Copy = solid("M8 2h13v14h-5v6H3V8h5zM10.200 4.200V8H16v5.800h2.800V4.200zM5.200 10.200v9.600h8.600v-9.600z");
export const Mic = solid("M8 2h8v12H8zM4 11h2.300v5.200h11.400V11H20v7.500h-6.850V22h-2.300v-3.500H4z");
export const Sound = solid("M2 8.500h5L13 3v18l-6-5.500H2zM16 7.500h2.300v9H16zM20 4.500h2.300v15H20z");
export const Eye = solid("M12 5c5 0 8.700 3.400 10.500 7-1.800 3.600-5.500 7-10.500 7S3.300 15.600 1.500 12C3.300 8.400 7 5 12 5zm0 2.200c-3.500 0-6.300 2-8 4.800 1.700 2.800 4.500 4.800 8 4.800s6.300-2 8-4.800c-1.700-2.800-4.500-4.800-8-4.800zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z");
export const EyeOff = line("M2.500 8c2 4 5.500 6 9.500 6s7.500-2 9.500-6M12 14v4.500M5.600 12 3 15.600M18.400 12l2.600 3.600", 2.3);
export const Tick = line("M4 12.500 9.500 18 20 6");
export const Cross = line("M5 5l14 14M19 5 5 19");
export const Menu = line("M3 6h18M3 12h18M3 18h18", 2.4);
export const Up = line("M12 21V4M5 11l7-7 7 7");
export const Restart = line("M5.500 7.500A8.500 8.500 0 1 1 3.500 12M5 2v6h6", 2.4);
export const Shuffle = line("M2 7h5l9 10h5M2 17h5l2-2.200M14 9.200 16 7h5M18 3.500 21.500 7 18 10.500M18 13.500l3.500 3.500-3.500 3.500", 2.2);
export const Ring = line("M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z", 2);
export const Spinner = line("M12 3a9 9 0 1 0 9 9", 3);
