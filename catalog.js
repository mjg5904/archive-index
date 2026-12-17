// Source pages group records by designer. IDs stay fixed when the grid is sorted.
const base = 'https://variousarchives.com/designers/';
const labels = ['Raf Simons','Helmut Lang','Maison Margiela'];
const sources = ['raf-simons','helmut-lang','maison-margiela'];
const records = [
 ['01',0,2003,'Outerwear','Consumed parachute jacket','Follow the straps across the front. Their horizontal lines interrupt the long vertical zip and make the chest look wider.','black harness bondage'],
 ['02',2,1994,'Knitwear','Doll wardrobe cardigan','Look at the buttons against the width of the body. Margiela enlarged a doll’s cardigan and kept the oversized proportions of its fastenings.','wool sweater cream'],
 ['03',1,2004,'Bottoms','Strapped cargo trousers','Trace the straps across the leg. The side pockets push the silhouette out while the bands pull it back in. Compare these with the shorter 1999 pair.','black pants bondage'],
 ['04',1,1999,'Outerwear','M69 tactical flak vest','Large front pockets divide the torso into blocks. The open armholes leave the shoulders free and make the body look compact.','military utility olive'],
 ['05',0,2001,'Knitwear','R crewneck sweater','Compare the small chest initial with the wide area of plain knit around it. The ribbed edges frame an otherwise quiet surface.','black embroidered jumper'],
 ['06',2,1998,'Tops','Two-way zipper top','Imagine opening the zip from the bottom. The hem can split into two points while the neckline stays closed.','zip knit red'],
 ['07',1,1999,'Bottoms','Cargo pocket shorts','The large pocket sits just above the hem. Compare the short distance below it with the longer line on the 2004 trousers.','utility military beige'],
 ['08',0,2014,'Outerwear','Sterling Ruby trench coat','A belt cuts across the two long lapels. Compare the space above and below the waist to see how the coat creates length.','collaboration long belted'],
 ['09',2,2006,'Bottoms','Plaid trousers','Use the check pattern as a ruler. A change in the direction of the lines makes a fold or a seam easier to spot.','check pants'],
 ['10',0,2009,'Knitwear','Christopher sweater','Compare the narrow neckline with the broad torso. The ribbed hem gathers the volume just above the waist.','cotton wool knit blue'],
 ['11',1,1998,'Outerwear','Padded zip jacket','The horizontal padding divides the body into short bands. The central zip connects those bands into a single vertical line.','puffer quilted'],
 ['12',2,2001,'Tops','Smocked batwing top','Follow the line from the wrist to the waist. Extra fabric below the arm creates a wing shape that narrows at the gathered hem.','drape gathered']
];
const catalog = records.map(([id,label,year,category,name,note,tags]) => ({
 id,brand:labels[label],year,category,name,note,tags,
 source:id==='02'?'https://www.metmuseum.org/art/collection/search/834971':base+sources[label]
}));
