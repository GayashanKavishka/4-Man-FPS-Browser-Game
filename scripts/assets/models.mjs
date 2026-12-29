// lods: triangle budget per level. parts:true keeps every node as its own variant; otherwise all nodes merge into one prop.
const P = (lods, x = {}) => ({ parts: true, lods, ...x });
export const MODELS = {
  fern_02: P([1000, 230]), calathea_orbifolia_01: P([1300, 300]), anthurium_botany_01: P([1800, 420]),
  shrub_02: P([2600, 650, 170]), shrub_03: P([800, 220]), pachira_aquatica_01: P([5000, 1300, 330], { group: /_(?:bark|leaves)_([a-d])$/ }),
  rock_moss_set_01: P([2400, 450]), rock_moss_set_02: P([1800, 350]), boulder_01: P([4000, 700]),
  root_cluster_01: P([6000, 1200]), dead_tree_trunk: P([4000, 900]),
  old_military_crate: { lods: [2600] }, wooden_military_crate: { lods: [2400] }, ammo_box: { lods: [1200] },
  vintage_radio_transceiver: { lods: [14000] }, classic_laptop: { lods: [5000] }, metal_jerrycan_green: { lods: [1600] },
  barrel_03: { lods: [1473] }, Lantern_01: { lods: [6000] },
  // Mission 2: the town
  SchoolDesk_01: { lods: [1600] }, SchoolChair_01: { lods: [1600] }, plastic_monobloc_chair_01: { lods: [1800] }, concrete_road_barrier: { lods: [900] }, covered_car: { lods: [6000] }, street_lamp_01: { lods: [2200] }, plastic_crate_01: { lods: [1600] }, cardboard_box_01: { lods: [500] }, wooden_bookshelf_worn: { lods: [1800] }, standing_chalkboard_01: { lods: [1200] }, old_tyre: { lods: [1400] }, trashbag: { lods: [900] }, cement_bag: { lods: [600] }, planter_pot_clay: { lods: [800] }, metal_office_desk: { lods: [1800] }, utility_box_01: { lods: [1500] },
};
